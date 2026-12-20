'use client'

import * as React from 'react'
import { cn } from 'cn'
import {
  ChevronDownIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  ChevronUpIcon,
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
}

const DEFAULT_LABELS: CarouselLabels = {
  previous: 'Previous slide',
  next: 'Next slide',
  slides: 'Slides',
  markers: 'Choose a slide',
  slide: (position, total) => `${position} of ${total}`,
  goTo: (position) => `Go to slide ${position}`,
  status: (position, total) => `Slide ${position} of ${total}`,
}

type CarouselLayout = {
  positions: readonly number[]
  pages: readonly number[]
  slideCount: number
}

const EMPTY_LAYOUT: CarouselLayout = { positions: [], pages: [], slideCount: 0 }

type CarouselContextValue = {
  orientation: CarouselOrientation
  align: CarouselAlign
  loop: boolean
  labels: CarouselLabels
  pages: readonly number[]
  page: number
  slideCount: number
  canScrollPrevious: boolean
  canScrollNext: boolean
  scrollToPage: (page: number) => void
  scrollPrevious: () => void
  scrollNext: () => void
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

function readLayout(
  viewport: HTMLDivElement,
  orientation: CarouselOrientation,
  align: CarouselAlign,
): CarouselLayout {
  const horizontal = orientation === 'horizontal'
  const size = horizontal ? viewport.clientWidth : viewport.clientHeight
  const scrollSize = horizontal ? viewport.scrollWidth : viewport.scrollHeight
  const max = Math.max(0, scrollSize - size)
  const slides = Array.from(viewport.children).filter(
    (child): child is HTMLElement =>
      child instanceof HTMLElement && child.dataset.slot === 'carousel-slide',
  )
  const positions: number[] = []
  const pages: number[] = []

  slides.forEach((slide, index) => {
    const offset = horizontal ? slide.offsetLeft : slide.offsetTop
    const length = horizontal ? slide.offsetWidth : slide.offsetHeight
    const target = align === 'center' ? offset - (size - length) / 2 : offset
    const position = Math.round(Math.min(max, Math.max(0, target)))
    const last = positions[positions.length - 1]
    if (last === undefined || position - last > 1) {
      positions.push(position)
      pages.push(index)
    }
  })

  return { positions, pages, slideCount: slides.length }
}

function nearestPage(positions: readonly number[], scroll: number) {
  let nearest = 0
  positions.forEach((position, index) => {
    if (Math.abs(position - scroll) < Math.abs(positions[nearest] - scroll)) {
      nearest = index
    }
  })
  return nearest
}

function Carousel({
  className,
  orientation = 'horizontal',
  align = 'start',
  loop = false,
  perView,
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
  labels?: Partial<CarouselLabels>
  onSlideChange?: (index: number) => void
}) {
  const viewportRef = React.useRef<HTMLDivElement | null>(null)
  const previousRef = React.useRef<HTMLButtonElement | null>(null)
  const nextRef = React.useRef<HTMLButtonElement | null>(null)
  const pendingRef = React.useRef<number | null>(null)
  const settledRef = React.useRef(0)
  const [layout, setLayout] = React.useState(EMPTY_LAYOUT)
  const [page, setPage] = React.useState(0)
  const [announcement, setAnnouncement] = React.useState('')

  const mergedLabels = React.useMemo(
    () => ({ ...DEFAULT_LABELS, ...labels }),
    [labels],
  )
  const horizontal = orientation === 'horizontal'

  const readScroll = (viewport: HTMLDivElement) =>
    horizontal ? viewport.scrollLeft : viewport.scrollTop

  const measure = React.useEffectEvent(() => {
    const viewport = viewportRef.current
    if (!viewport) return
    const next = readLayout(viewport, orientation, align)
    const changed =
      next.slideCount !== layout.slideCount ||
      next.positions.join() !== layout.positions.join()
    if (changed) setLayout(next)
    if (pendingRef.current === null) {
      setPage(nearestPage(next.positions, readScroll(viewport)))
    }
  })

  const followScroll = React.useEffectEvent(() => {
    const viewport = viewportRef.current
    if (!viewport || pendingRef.current !== null) return
    setPage(nearestPage(layout.positions, readScroll(viewport)))
  })

  const settle = React.useEffectEvent(() => {
    const viewport = viewportRef.current
    if (!viewport) return
    pendingRef.current = null
    const settled = nearestPage(layout.positions, readScroll(viewport))
    setPage(settled)
    if (settled === settledRef.current) return
    settledRef.current = settled
    const slide = layout.pages[settled] ?? 0
    setAnnouncement(mergedLabels.status(slide + 1, layout.slideCount))
    onSlideChange?.(slide)
  })

  const scrollToPage = React.useCallback(
    (target: number) => {
      const viewport = viewportRef.current
      const position = layout.positions[target]
      if (!viewport || position === undefined) return
      setPage(target)
      const scroll = horizontal ? viewport.scrollLeft : viewport.scrollTop
      if (Math.abs(position - scroll) < 1) return
      pendingRef.current = target
      viewport.scrollTo(horizontal ? { left: position } : { top: position })
    },
    [layout.positions, horizontal],
  )

  const goToPage = React.useEffectEvent((target: number) => {
    scrollToPage(target)
  })

  const pageOfSlide = React.useEffectEvent((slide: number) => {
    let found = 0
    layout.pages.forEach((first, index) => {
      if (first <= slide) found = index
    })
    return found
  })

  const pageAfterDrag = React.useEffectEvent((from: number, moved: number) => {
    const viewport = viewportRef.current
    if (!viewport) return from
    const size = horizontal ? viewport.clientWidth : viewport.clientHeight
    const nearest = nearestPage(layout.positions, readScroll(viewport))
    if (nearest !== from || Math.abs(moved) < size * 0.15) return nearest
    const step = moved < 0 ? 1 : -1
    return Math.min(layout.positions.length - 1, Math.max(0, from + step))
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
      const scroll = vertical ? viewport.scrollTop : viewport.scrollLeft
      drag = {
        id: event.pointerId,
        start: pointAt(event),
        scroll,
        from: nearestPage(layout.positions, scroll),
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
      if (visible) return
      event.preventDefault()
      const index = Array.from(viewport.children).indexOf(slide)
      goToPage(pageOfSlide(index))
    }

    viewport.addEventListener('pointerdown', handlePointerDown)
    viewport.addEventListener('pointermove', handlePointerMove)
    viewport.addEventListener('pointerup', handlePointerUp)
    viewport.addEventListener('pointercancel', handlePointerUp)
    viewport.addEventListener('click', handleClick, true)

    return () => {
      viewport.removeEventListener('pointerdown', handlePointerDown)
      viewport.removeEventListener('pointermove', handlePointerMove)
      viewport.removeEventListener('pointerup', handlePointerUp)
      viewport.removeEventListener('pointercancel', handlePointerUp)
      viewport.removeEventListener('click', handleClick, true)
    }
  }, [orientation, layout.positions])

  React.useEffect(() => {
    const viewport = viewportRef.current
    if (!viewport) return

    const nativeScrollEnd = 'onscrollend' in window
    let frame = 0
    let timer: ReturnType<typeof setTimeout> | undefined

    const handleScroll = () => {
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
    const handleScrollEnd = () => settle()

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
  }, [orientation, align])

  const pageCount = layout.positions.length
  const canScrollPrevious = pageCount > 1 && (loop || page > 0)
  const canScrollNext = pageCount > 1 && (loop || page < pageCount - 1)

  const scrollPrevious = React.useCallback(() => {
    const from = pendingRef.current ?? page
    if (from > 0) {
      if (!loop && from - 1 === 0) nextRef.current?.focus()
      scrollToPage(from - 1)
      return
    }
    if (loop) scrollToPage(pageCount - 1)
  }, [page, pageCount, loop, scrollToPage])

  const scrollNext = React.useCallback(() => {
    const from = pendingRef.current ?? page
    if (from < pageCount - 1) {
      if (!loop && from + 1 === pageCount - 1) previousRef.current?.focus()
      scrollToPage(from + 1)
      return
    }
    if (loop) scrollToPage(0)
  }, [page, pageCount, loop, scrollToPage])

  const context = React.useMemo<CarouselContextValue>(
    () => ({
      orientation,
      align,
      loop,
      labels: mergedLabels,
      pages: layout.pages,
      page,
      slideCount: layout.slideCount,
      canScrollPrevious,
      canScrollNext,
      scrollToPage,
      scrollPrevious,
      scrollNext,
      viewportRef,
      previousRef,
      nextRef,
    }),
    [
      orientation,
      align,
      loop,
      mergedLabels,
      layout.pages,
      layout.slideCount,
      page,
      canScrollPrevious,
      canScrollNext,
      scrollToPage,
      scrollPrevious,
      scrollNext,
    ],
  )

  return (
    <CarouselContext value={context}>
      <section
        data-slot="carousel"
        data-orientation={orientation}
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
          'group/carousel relative grid grid-cols-1 gap-y-3',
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
        'relative col-start-1 row-start-1 flex min-w-0 snap-mandatory gap-(--carousel-gap) rounded-2xl [--carousel-gap:--spacing(4)] no-scrollbar outline-none touch-manipulation group-data-horizontal/carousel:snap-x group-data-horizontal/carousel:overflow-x-auto group-data-horizontal/carousel:overscroll-x-contain group-data-vertical/carousel:snap-y group-data-vertical/carousel:flex-col group-data-vertical/carousel:overflow-y-auto group-data-vertical/carousel:overscroll-y-contain focus-visible:ring-3 focus-visible:ring-ring/30 motion-safe:scroll-smooth pointer-fine:cursor-grab data-dragging:cursor-grabbing data-dragging:snap-none data-dragging:scroll-auto data-dragging:select-none',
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
  CarouselMarkers,
  CarouselNext,
  CarouselPrevious,
  CarouselSlide,
  useCarousel,
}
export type { CarouselLabels }
