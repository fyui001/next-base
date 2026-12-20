'use client'

import * as React from 'react'
import { cn } from 'cn'
import {
  ChevronDownIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  ChevronUpIcon,
  MaximizeIcon,
  MinimizeIcon,
} from 'lucide-react'

import { Button } from '@/components/ui/button'

type CarouselOrientation = 'horizontal' | 'vertical'
type CarouselAlign = 'start' | 'center'

type CarouselLabels = {
  previous: string
  next: string
  slides: string
  markers: string
  slide: (position: number, total: number) => string
  goTo: (position: number) => string
  status: (position: number, total: number) => string
  enterFullscreen: string
  exitFullscreen: string
}

const DEFAULT_LABELS: CarouselLabels = {
  previous: 'Previous slide',
  next: 'Next slide',
  slides: 'Slides',
  markers: 'Choose a slide',
  slide: (position, total) => `${position} of ${total}`,
  goTo: (position) => `Go to slide ${position}`,
  status: (position, total) => `Slide ${position} of ${total}`,
  enterFullscreen: 'Full screen',
  exitFullscreen: 'Exit full screen',
}

type CarouselLayout = {
  pages: readonly number[]
  slideCount: number
  looping: boolean
}

const EMPTY_LAYOUT: CarouselLayout = {
  pages: [],
  slideCount: 0,
  looping: false,
}

type CarouselContextValue = {
  orientation: CarouselOrientation
  align: CarouselAlign
  labels: CarouselLabels
  pages: readonly number[]
  page: number
  slideCount: number
  canScrollPrevious: boolean
  canScrollNext: boolean
  scrollToPage: (page: number) => void
  scrollPrevious: () => void
  scrollNext: () => void
  fullscreen: boolean
  toggleFullscreen: () => void
  viewportRef: React.RefObject<HTMLDivElement | null>
  previousRef: React.RefObject<HTMLButtonElement | null>
  nextRef: React.RefObject<HTMLButtonElement | null>
}

const CarouselContext = React.createContext<CarouselContextValue | null>(null)

function useCarousel() {
  const context = React.useContext(CarouselContext)
  if (!context) {
    throw new Error('useCarousel must be used inside <Carousel>')
  }
  return context
}

const CarouselSlideContext = React.createContext<{
  index: number
  total: number
} | null>(null)

class CarouselTrack {
  constructor(
    private readonly viewport: HTMLDivElement,
    private readonly orientation: CarouselOrientation,
    private readonly align: CarouselAlign,
  ) {}

  get horizontal() {
    return this.orientation === 'horizontal'
  }

  get scroll() {
    return this.horizontal ? this.viewport.scrollLeft : this.viewport.scrollTop
  }

  set scroll(value: number) {
    if (this.horizontal) this.viewport.scrollLeft = value
    else this.viewport.scrollTop = value
  }

  get size() {
    return this.horizontal
      ? this.viewport.clientWidth
      : this.viewport.clientHeight
  }

  slides() {
    return Array.from(this.viewport.children).filter(
      (child): child is HTMLElement =>
        child instanceof HTMLElement && child.dataset.slot === 'carousel-slide',
    )
  }

  visibleCount() {
    const first = this.slides()[0]
    if (!first) return 1
    const length = this.horizontal ? first.offsetWidth : first.offsetHeight
    return length > 0 ? Math.max(1, Math.round(this.size / length)) : 1
  }

  canLoop() {
    return this.slides().length >= this.visibleCount() + 2
  }

  targetOf(slide: HTMLElement) {
    const scrollSize = this.horizontal
      ? this.viewport.scrollWidth
      : this.viewport.scrollHeight
    const max = Math.max(0, scrollSize - this.size)
    const offset = this.horizontal ? slide.offsetLeft : slide.offsetTop
    const length = this.horizontal ? slide.offsetWidth : slide.offsetHeight
    const target =
      this.align === 'center' ? offset - (this.size - length) / 2 : offset
    return Math.round(Math.min(max, Math.max(0, target)))
  }

  pages(looping: boolean) {
    const slides = this.slides()
    if (looping) {
      return {
        pages: slides.map((_, index) => index),
        targets: slides.map((slide) => this.targetOf(slide)),
      }
    }
    const pages: number[] = []
    const targets: number[] = []
    slides.forEach((slide, index) => {
      const target = this.targetOf(slide)
      const last = targets[targets.length - 1]
      if (last === undefined || target - last > 1) {
        targets.push(target)
        pages.push(index)
      }
    })
    return { pages, targets }
  }

  nearest(targets: readonly number[]) {
    const scroll = this.scroll
    let nearest = 0
    targets.forEach((target, index) => {
      if (Math.abs(target - scroll) < Math.abs(targets[nearest] - scroll)) {
        nearest = index
      }
    })
    return nearest
  }

  visualIndex(slide: number) {
    const element = this.slides()[slide]
    if (!element) return slide
    const order = Number(element.style.order || 0)
    return Number.isNaN(order) ? slide : order
  }

  center(slide: number, snap = false) {
    const slides = this.slides()
    const count = slides.length
    const current = slides[slide]
    if (!current) return
    const before = Math.floor((count - this.visibleCount()) / 2)
    const offset = this.targetOf(current) - this.scroll
    this.viewport.setAttribute('data-rearranging', '')
    slides.forEach((element, index) => {
      element.style.order = String((index - slide + before + count) % count)
    })
    this.scroll = this.targetOf(current) - (snap ? 0 : offset)
    requestAnimationFrame(() =>
      requestAnimationFrame(() =>
        this.viewport.removeAttribute('data-rearranging'),
      ),
    )
  }

  clearOrder() {
    this.slides().forEach((element) => element.style.removeProperty('order'))
  }

  scrollTo(position: number) {
    this.viewport.scrollTo(
      this.horizontal ? { left: position } : { top: position },
    )
  }
}

function Carousel({
  className,
  orientation = 'horizontal',
  align = 'start',
  loop = false,
  perView,
  aspect,
  tapToMove = true,
  labels,
  onSlideChange,
  style,
  children,
  ...props
}: React.ComponentProps<'section'> & {
  orientation?: CarouselOrientation
  align?: CarouselAlign
  loop?: boolean
  perView?: number
  aspect?: 'video'
  tapToMove?: boolean
  labels?: Partial<CarouselLabels>
  onSlideChange?: (index: number) => void
}) {
  const sectionRef = React.useRef<HTMLElement | null>(null)
  const viewportRef = React.useRef<HTMLDivElement | null>(null)
  const previousRef = React.useRef<HTMLButtonElement | null>(null)
  const nextRef = React.useRef<HTMLButtonElement | null>(null)
  const pendingRef = React.useRef<number | null>(null)
  const settledRef = React.useRef(0)
  const centeredRef = React.useRef<number | null>(null)
  const [layout, setLayout] = React.useState(EMPTY_LAYOUT)
  const [page, setPage] = React.useState(0)
  const [announcement, setAnnouncement] = React.useState('')
  const [fullscreen, setFullscreen] = React.useState(false)

  React.useEffect(() => {
    const handleChange = () => {
      const active = document.fullscreenElement === sectionRef.current
      setFullscreen(active)
      if (active) viewportRef.current?.focus()
    }
    document.addEventListener('fullscreenchange', handleChange)
    return () => document.removeEventListener('fullscreenchange', handleChange)
  }, [])

  const toggleFullscreen = React.useCallback(() => {
    const section = sectionRef.current
    if (!section) return
    if (document.fullscreenElement === section) {
      void document.exitFullscreen()
    } else {
      void section.requestFullscreen?.()
    }
  }, [])

  const mergedLabels = React.useMemo(
    () => ({ ...DEFAULT_LABELS, ...labels }),
    [labels],
  )

  const track = React.useEffectEvent(() => {
    const viewport = viewportRef.current
    return viewport ? new CarouselTrack(viewport, orientation, align) : null
  })

  const measure = React.useEffectEvent(() => {
    const current = track()
    if (!current) return
    const looping = loop && current.canLoop()
    if (looping) {
      const keep = centeredRef.current ?? settledRef.current
      current.center(keep, pendingRef.current === null)
      centeredRef.current = keep
    } else if (centeredRef.current !== null) {
      current.clearOrder()
      centeredRef.current = null
    }
    const { pages, targets } = current.pages(looping)
    if (
      looping !== layout.looping ||
      pages.length !== layout.pages.length ||
      current.slides().length !== layout.slideCount
    ) {
      setLayout({ pages, slideCount: current.slides().length, looping })
    }
    if (pendingRef.current === null) setPage(current.nearest(targets))
  })

  const followScroll = React.useEffectEvent(() => {
    const current = track()
    if (!current || pendingRef.current !== null) return
    setPage(current.nearest(current.pages(layout.looping).targets))
  })

  const settle = React.useEffectEvent(() => {
    const current = track()
    if (!current) return
    pendingRef.current = null
    const settled = current.nearest(current.pages(layout.looping).targets)
    setPage(settled)
    if (layout.looping && centeredRef.current !== settled) {
      current.center(settled)
      centeredRef.current = settled
    }
    if (settled === settledRef.current) return
    settledRef.current = settled
    const slide = layout.pages[settled] ?? 0
    setAnnouncement(mergedLabels.status(slide + 1, layout.slideCount))
    onSlideChange?.(slide)
  })

  const scrollToPage = React.useCallback(
    (target: number) => {
      const viewport = viewportRef.current
      if (!viewport) return
      const current = new CarouselTrack(viewport, orientation, align)
      const position = current.pages(layout.looping).targets[target]
      if (position === undefined) return
      setPage(target)
      if (Math.abs(position - current.scroll) < 1) return
      pendingRef.current = target
      current.scrollTo(position)
    },
    [orientation, align, layout.looping],
  )

  const step = React.useCallback(
    (direction: 1 | -1) => {
      const viewport = viewportRef.current
      const count = layout.pages.length
      if (!viewport || count < 2) return
      const from = pendingRef.current ?? page
      if (!layout.looping) {
        const target = from + direction
        if (target < 0 || target > count - 1) return
        if (target === 0) nextRef.current?.focus()
        if (target === count - 1) previousRef.current?.focus()
        scrollToPage(target)
        return
      }
      const current = new CarouselTrack(viewport, orientation, align)
      const target = (from + direction + count) % count
      const ahead = current.visualIndex(target) - current.visualIndex(from)
      if (Math.sign(ahead) !== direction) return
      scrollToPage(target)
    },
    [
      layout.pages.length,
      layout.looping,
      page,
      orientation,
      align,
      scrollToPage,
    ],
  )

  const scrollPrevious = React.useCallback(() => step(-1), [step])
  const scrollNext = React.useCallback(() => step(1), [step])

  const goToPage = React.useEffectEvent((target: number) => {
    scrollToPage(target)
  })

  const goStep = React.useEffectEvent((direction: 1 | -1) => {
    step(direction)
  })

  const tapping = React.useEffectEvent(() => tapToMove)

  const pageOfSlide = React.useEffectEvent((slide: number) => {
    let found = 0
    layout.pages.forEach((first, index) => {
      if (first <= slide) found = index
    })
    return found
  })

  const pageAfterDrag = React.useEffectEvent((from: number, moved: number) => {
    const current = track()
    if (!current) return from
    const nearest = current.nearest(current.pages(layout.looping).targets)
    if (nearest !== from || Math.abs(moved) < current.size * 0.15) {
      return nearest
    }
    const count = layout.pages.length
    const target = from + (moved < 0 ? 1 : -1)
    if (layout.looping) return (target + count) % count
    return Math.min(count - 1, Math.max(0, target))
  })

  const pageNow = React.useEffectEvent(() => {
    const current = track()
    return current ? current.nearest(current.pages(layout.looping).targets) : 0
  })

  React.useEffect(() => {
    const viewport = viewportRef.current
    if (!viewport) return

    const vertical = orientation === 'vertical'
    let drag: {
      id: number
      start: number
      scroll: number
      from: number
      moved: number
    } | null = null
    let suppressClick = false

    const pointAt = (event: PointerEvent) =>
      vertical ? event.clientY : event.clientX

    const handlePointerDown = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse' || event.button !== 0) return
      drag = {
        id: event.pointerId,
        start: pointAt(event),
        scroll: vertical ? viewport.scrollTop : viewport.scrollLeft,
        from: pageNow(),
        moved: 0,
      }
    }

    const handlePointerMove = (event: PointerEvent) => {
      if (!drag || event.pointerId !== drag.id) return
      drag.moved = pointAt(event) - drag.start
      if (!viewport.hasAttribute('data-dragging')) {
        if (Math.abs(drag.moved) < 5) return
        viewport.setAttribute('data-dragging', '')
        try {
          viewport.setPointerCapture(event.pointerId)
        } catch {}
      }
      event.preventDefault()
      const next = drag.scroll - drag.moved
      if (vertical) viewport.scrollTop = next
      else viewport.scrollLeft = next
    }

    const handlePointerUp = (event: PointerEvent) => {
      if (!drag || event.pointerId !== drag.id) return
      const ended = drag
      drag = null
      if (!viewport.hasAttribute('data-dragging')) return
      suppressClick = true
      const target = pageAfterDrag(ended.from, ended.moved)
      viewport.removeAttribute('data-dragging')
      goToPage(target)
    }

    const handleClick = (event: MouseEvent) => {
      if (suppressClick) {
        suppressClick = false
        event.preventDefault()
        event.stopPropagation()
        return
      }
      const slide = (event.target as HTMLElement).closest<HTMLElement>(
        '[data-slot=carousel-slide]',
      )
      if (!slide || slide.parentElement !== viewport) return
      const box = slide.getBoundingClientRect()
      const frame = viewport.getBoundingClientRect()
      const visible = vertical
        ? box.top >= frame.top - 1 && box.bottom <= frame.bottom + 1
        : box.left >= frame.left - 1 && box.right <= frame.right + 1
      if (!visible) {
        event.preventDefault()
        const index = Array.from(viewport.children).indexOf(slide)
        goToPage(pageOfSlide(index))
        return
      }
      if (!tapping()) return
      const target = event.target as HTMLElement
      if (
        target.closest(
          'a, button, input, select, textarea, label, summary, [role=button], [contenteditable]',
        )
      ) {
        return
      }
      if (String(getSelection() ?? '')) return
      const along = vertical
        ? (event.clientY - frame.top) / frame.height
        : (event.clientX - frame.left) / frame.width
      if (along < 1 / 3) goStep(-1)
      else if (along > 2 / 3) goStep(1)
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.target !== viewport) return
      const back = vertical ? 'ArrowUp' : 'ArrowLeft'
      const forward = vertical ? 'ArrowDown' : 'ArrowRight'
      if (event.key === back) {
        event.preventDefault()
        goStep(-1)
      } else if (event.key === forward) {
        event.preventDefault()
        goStep(1)
      }
    }

    viewport.addEventListener('pointerdown', handlePointerDown)
    viewport.addEventListener('pointermove', handlePointerMove)
    viewport.addEventListener('pointerup', handlePointerUp)
    viewport.addEventListener('pointercancel', handlePointerUp)
    viewport.addEventListener('click', handleClick, true)
    viewport.addEventListener('keydown', handleKeyDown)

    return () => {
      viewport.removeEventListener('keydown', handleKeyDown)
      viewport.removeEventListener('pointerdown', handlePointerDown)
      viewport.removeEventListener('pointermove', handlePointerMove)
      viewport.removeEventListener('pointerup', handlePointerUp)
      viewport.removeEventListener('pointercancel', handlePointerUp)
      viewport.removeEventListener('click', handleClick, true)
    }
  }, [orientation])

  React.useEffect(() => {
    const viewport = viewportRef.current
    if (!viewport) return

    const nativeScrollEnd = 'onscrollend' in window
    let frame = 0
    let timer: ReturnType<typeof setTimeout> | undefined

    const handleScroll = () => {
      if (viewport.hasAttribute('data-rearranging')) return
      if (!frame) {
        frame = requestAnimationFrame(() => {
          frame = 0
          followScroll()
        })
      }
      if (!nativeScrollEnd) {
        clearTimeout(timer)
        timer = setTimeout(() => settle(), 150)
      }
    }
    const handleScrollEnd = () => {
      if (viewport.hasAttribute('data-dragging')) return
      settle()
    }

    const resize = new ResizeObserver(() => measure())
    const observeSlides = () => {
      resize.disconnect()
      resize.observe(viewport)
      Array.from(viewport.children).forEach((child) => resize.observe(child))
    }
    const mutation = new MutationObserver(() => {
      observeSlides()
      measure()
    })

    observeSlides()
    mutation.observe(viewport, { childList: true })
    viewport.addEventListener('scroll', handleScroll, { passive: true })
    if (nativeScrollEnd) {
      viewport.addEventListener('scrollend', handleScrollEnd)
    }

    return () => {
      cancelAnimationFrame(frame)
      clearTimeout(timer)
      resize.disconnect()
      mutation.disconnect()
      viewport.removeEventListener('scroll', handleScroll)
      viewport.removeEventListener('scrollend', handleScrollEnd)
    }
  }, [orientation, align, loop])

  const pageCount = layout.pages.length
  const canScrollPrevious = pageCount > 1 && (layout.looping || page > 0)
  const canScrollNext =
    pageCount > 1 && (layout.looping || page < pageCount - 1)

  const context = React.useMemo<CarouselContextValue>(
    () => ({
      orientation,
      align,
      labels: mergedLabels,
      pages: layout.pages,
      page,
      slideCount: layout.slideCount,
      canScrollPrevious,
      canScrollNext,
      scrollToPage,
      scrollPrevious,
      scrollNext,
      fullscreen,
      toggleFullscreen,
      viewportRef,
      previousRef,
      nextRef,
    }),
    [
      orientation,
      align,
      mergedLabels,
      layout.pages,
      layout.slideCount,
      page,
      canScrollPrevious,
      canScrollNext,
      scrollToPage,
      scrollPrevious,
      scrollNext,
      fullscreen,
      toggleFullscreen,
    ],
  )

  return (
    <CarouselContext value={context}>
      <section
        ref={sectionRef}
        data-slot="carousel"
        data-orientation={orientation}
        data-aspect={aspect}
        data-fullscreen={fullscreen ? '' : undefined}
        aria-roledescription="carousel"
        style={
          perView === undefined
            ? style
            : ({
                '--carousel-per-view': perView,
                ...style,
              } as React.CSSProperties)
        }
        className={cn(
          'group/carousel relative grid grid-cols-1 gap-y-3 data-fullscreen:h-dvh data-fullscreen:w-dvw data-fullscreen:max-w-none data-fullscreen:grid-rows-[minmax(0,1fr)_auto] data-fullscreen:bg-background data-fullscreen:p-4 sm:data-fullscreen:p-8',
          className,
        )}
        {...props}
      >
        {children}
        <p data-slot="carousel-status" role="status" className="sr-only">
          {announcement}
        </p>
      </section>
    </CarouselContext>
  )
}

function CarouselContent({
  className,
  children,
  ...props
}: React.ComponentProps<'div'>) {
  const { labels, viewportRef } = useCarousel()
  const slides = React.Children.toArray(children)

  return (
    <div
      ref={viewportRef}
      data-slot="carousel-content"
      role="group"
      aria-label={labels.slides}
      tabIndex={0}
      className={cn(
        'relative col-start-1 row-start-1 flex min-h-0 min-w-0 group-data-fullscreen/carousel:h-full snap-mandatory gap-(--carousel-gap) rounded-2xl [--carousel-gap:--spacing(4)] no-scrollbar outline-none touch-manipulation group-data-horizontal/carousel:snap-x group-data-horizontal/carousel:overflow-x-auto group-data-horizontal/carousel:overscroll-x-contain group-data-vertical/carousel:snap-y group-data-vertical/carousel:flex-col group-data-vertical/carousel:overflow-y-auto group-data-vertical/carousel:overscroll-y-contain focus-visible:ring-3 focus-visible:ring-ring/30 motion-safe:scroll-smooth pointer-fine:cursor-grab data-dragging:cursor-grabbing data-dragging:snap-none data-dragging:scroll-auto data-dragging:select-none data-rearranging:snap-none data-rearranging:scroll-auto',
        className,
      )}
      {...props}
    >
      {slides.map((child, index) => (
        <CarouselSlideContext
          key={React.isValidElement(child) ? (child.key ?? index) : index}
          value={{ index, total: slides.length }}
        >
          {child}
        </CarouselSlideContext>
      ))}
    </div>
  )
}

function CarouselSlide({ className, ...props }: React.ComponentProps<'div'>) {
  const { align, labels } = useCarousel()
  const position = React.useContext(CarouselSlideContext)

  return (
    <div
      data-slot="carousel-slide"
      role="group"
      aria-roledescription="slide"
      aria-label={
        position ? labels.slide(position.index + 1, position.total) : undefined
      }
      className={cn(
        'min-h-0 min-w-0 shrink-0 grow-0 basis-[calc((100%_-_(var(--carousel-per-view,1)_-_1)_*_var(--carousel-gap))_/_var(--carousel-per-view,1))]',
        'group-data-fullscreen/carousel:flex group-data-fullscreen/carousel:h-full group-data-fullscreen/carousel:items-center group-data-fullscreen/carousel:justify-center group-data-fullscreen/carousel:[container-type:size]',
        'group-data-[aspect=video]/carousel:*:aspect-video group-data-[aspect=video]/carousel:*:w-full group-data-fullscreen/carousel:group-data-[aspect=video]/carousel:*:w-[min(100cqw,calc(100cqh*16/9))]',
        align === 'center' ? 'snap-center' : 'snap-start',
        className,
      )}
      {...props}
    />
  )
}

function CarouselPrevious({
  className,
  variant = 'outline',
  size = 'icon-sm',
  ...props
}: React.ComponentProps<typeof Button>) {
  const {
    orientation,
    labels,
    canScrollPrevious,
    scrollPrevious,
    previousRef,
  } = useCarousel()

  return (
    <Button
      ref={previousRef}
      data-slot="carousel-previous"
      variant={variant}
      size={size}
      aria-label={labels.previous}
      disabled={!canScrollPrevious}
      onClick={scrollPrevious}
      className={cn(
        'z-10 col-start-1 row-start-1 touch-manipulation rounded-full bg-background shadow-sm group-data-horizontal/carousel:ml-2 group-data-horizontal/carousel:self-center group-data-horizontal/carousel:justify-self-start group-data-vertical/carousel:mt-2 group-data-vertical/carousel:self-start group-data-vertical/carousel:justify-self-center',
        className,
      )}
      {...props}
    >
      {orientation === 'horizontal' ? <ChevronLeftIcon /> : <ChevronUpIcon />}
    </Button>
  )
}

function CarouselNext({
  className,
  variant = 'outline',
  size = 'icon-sm',
  ...props
}: React.ComponentProps<typeof Button>) {
  const { orientation, labels, canScrollNext, scrollNext, nextRef } =
    useCarousel()

  return (
    <Button
      ref={nextRef}
      data-slot="carousel-next"
      variant={variant}
      size={size}
      aria-label={labels.next}
      disabled={!canScrollNext}
      onClick={scrollNext}
      className={cn(
        'z-10 col-start-1 row-start-1 touch-manipulation rounded-full bg-background shadow-sm group-data-horizontal/carousel:mr-2 group-data-horizontal/carousel:self-center group-data-horizontal/carousel:justify-self-end group-data-vertical/carousel:mb-2 group-data-vertical/carousel:self-end group-data-vertical/carousel:justify-self-center',
        className,
      )}
      {...props}
    >
      {orientation === 'horizontal' ? (
        <ChevronRightIcon />
      ) : (
        <ChevronDownIcon />
      )}
    </Button>
  )
}

function CarouselFullscreen({
  className,
  variant = 'outline',
  size = 'icon-sm',
  ...props
}: React.ComponentProps<typeof Button>) {
  const { labels, fullscreen, toggleFullscreen } = useCarousel()

  return (
    <Button
      data-slot="carousel-fullscreen"
      variant={variant}
      size={size}
      aria-label={fullscreen ? labels.exitFullscreen : labels.enterFullscreen}
      onClick={toggleFullscreen}
      className={cn(
        'z-10 col-start-1 row-start-1 mt-2 mr-2 self-start justify-self-end rounded-full bg-background shadow-sm',
        className,
      )}
      {...props}
    >
      {fullscreen ? <MinimizeIcon /> : <MaximizeIcon />}
    </Button>
  )
}

function CarouselMarkers({ className, ...props }: React.ComponentProps<'nav'>) {
  const { labels, pages, page, scrollToPage } = useCarousel()

  return (
    <nav
      data-slot="carousel-markers"
      aria-label={labels.markers}
      className={cn(
        'col-start-1 row-start-2 flex min-h-6 flex-wrap items-center justify-center',
        className,
      )}
      {...props}
    >
      {pages.map((slide, index) => (
        <button
          key={slide}
          type="button"
          data-slot="carousel-marker"
          aria-label={labels.goTo(slide + 1)}
          aria-current={index === page ? 'true' : undefined}
          onClick={() => scrollToPage(index)}
          className="group/marker flex h-6 min-w-6 touch-manipulation items-center justify-center rounded-full px-1 outline-none focus-visible:ring-3 focus-visible:ring-ring/30"
        >
          <span className="h-2 w-2 rounded-full bg-control-border group-aria-[current=true]/marker:w-5 group-aria-[current=true]/marker:bg-primary motion-safe:transition-all" />
        </button>
      ))}
    </nav>
  )
}

export {
  Carousel,
  CarouselContent,
  CarouselFullscreen,
  CarouselMarkers,
  CarouselNext,
  CarouselPrevious,
  CarouselSlide,
  useCarousel,
}
export type { CarouselLabels }
