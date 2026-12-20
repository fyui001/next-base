'use client'

import * as React from 'react'
import { flushSync } from 'react-dom'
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
  before: number
}

const EMPTY_LAYOUT: CarouselLayout = {
  pages: [],
  slideCount: 0,
  looping: false,
  before: 0,
}

type CarouselViewportProps = Pick<
  React.ComponentProps<'div'>,
  | 'onPointerDown'
  | 'onPointerMove'
  | 'onPointerUp'
  | 'onPointerCancel'
  | 'onClickCapture'
  | 'onKeyDown'
  | 'onScroll'
  | 'onScrollEnd'
>

type CarouselConfig = {
  orientation: CarouselOrientation
  align: CarouselAlign
  labels: CarouselLabels
}

type CarouselContextValue = CarouselConfig & {
  pages: readonly number[]
  page: number
  slideCount: number
  center: number | null
  before: number
  dragging: boolean
  canScrollPrevious: boolean
  canScrollNext: boolean
  scrollToPage: (page: number) => void
  scrollPrevious: () => void
  scrollNext: () => void
  fullscreen: boolean
  toggleFullscreen: () => void
  measure: () => void
  viewportProps: CarouselViewportProps
  viewportRef: React.RefObject<HTMLDivElement | null>
  previousRef: React.RefObject<HTMLButtonElement | null>
  nextRef: React.RefObject<HTMLButtonElement | null>
}

const CarouselContext = React.createContext<CarouselContextValue | null>(null)
const CarouselConfigContext = React.createContext<CarouselConfig | null>(null)

function useCarousel() {
  const context = React.useContext(CarouselContext)
  if (!context) {
    throw new Error('useCarousel must be used inside <Carousel>')
  }
  return context
}

type CarouselSlidePosition = {
  index: number
  total: number
  order: number | undefined
}

const CarouselSlideContext = React.createContext<CarouselSlidePosition | null>(
  null,
)

const CONTROLS =
  'a, button, input, select, textarea, label, summary, [role=button], [contenteditable]'

function slideElements(viewport: HTMLElement) {
  return Array.from(viewport.children).filter(
    (child): child is HTMLElement =>
      child instanceof HTMLElement && child.dataset.slot === 'carousel-slide',
  )
}

function scrollOf(viewport: HTMLElement, horizontal: boolean) {
  return horizontal ? viewport.scrollLeft : viewport.scrollTop
}

function sizeOf(viewport: HTMLElement, horizontal: boolean) {
  return horizontal ? viewport.clientWidth : viewport.clientHeight
}

function scrollViewport(
  viewport: HTMLElement,
  horizontal: boolean,
  position: number,
  behavior: ScrollBehavior,
) {
  viewport.scrollTo(
    horizontal ? { left: position, behavior } : { top: position, behavior },
  )
}

function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

function orderOf(index: number, center: number, before: number, count: number) {
  return (index - center + before + count) % count
}

function nearest(targets: readonly number[], scroll: number) {
  let found = 0
  targets.forEach((target, index) => {
    if (Math.abs(target - scroll) < Math.abs(targets[found] - scroll)) {
      found = index
    }
  })
  return found
}

function samePages(a: readonly number[], b: readonly number[]) {
  return a.length === b.length && a.every((value, index) => value === b[index])
}

function readTrack(
  viewport: HTMLElement,
  horizontal: boolean,
  align: CarouselAlign,
  loop: boolean,
) {
  const slides = slideElements(viewport)
  const size = sizeOf(viewport, horizontal)
  const lengths = slides.map((slide) =>
    horizontal ? slide.offsetWidth : slide.offsetHeight,
  )
  const visible =
    lengths[0] > 0 ? Math.max(1, Math.round(size / lengths[0])) : 1
  const looping = loop && slides.length >= visible + 2
  const scrollSize = horizontal ? viewport.scrollWidth : viewport.scrollHeight
  const max = Math.max(0, scrollSize - size)
  const positions = slides.map((slide, index) => {
    const offset = horizontal ? slide.offsetLeft : slide.offsetTop
    const target =
      align === 'center' ? offset - (size - lengths[index]) / 2 : offset
    return Math.round(Math.min(max, Math.max(0, target)))
  })
  const pages: number[] = []
  const targets: number[] = []
  positions.forEach((target, index) => {
    const last = targets[targets.length - 1]
    if (looping || last === undefined || target - last > 1) {
      targets.push(target)
      pages.push(index)
    }
  })
  return {
    pages,
    targets,
    slideCount: slides.length,
    looping,
    before: Math.floor((slides.length - visible) / 2),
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
  const horizontal = orientation === 'horizontal'
  const sectionRef = React.useRef<HTMLElement | null>(null)
  const viewportRef = React.useRef<HTMLDivElement | null>(null)
  const previousRef = React.useRef<HTMLButtonElement | null>(null)
  const nextRef = React.useRef<HTMLButtonElement | null>(null)
  const targetsRef = React.useRef<readonly number[]>([])
  const pendingRef = React.useRef<number | null>(null)
  const settledRef = React.useRef(0)
  const timerRef = React.useRef<ReturnType<typeof setTimeout> | undefined>(
    undefined,
  )
  const suppressClickRef = React.useRef(false)
  const dragRef = React.useRef<{
    id: number
    start: number
    scroll: number
    from: number
    moved: number
    active: boolean
  } | null>(null)
  const [layout, setLayout] = React.useState(EMPTY_LAYOUT)
  const [page, setPage] = React.useState(0)
  const [center, setCenter] = React.useState<number | null>(null)
  const [dragging, setDragging] = React.useState(false)
  const [announcement, setAnnouncement] = React.useState('')
  const [fullscreen, setFullscreen] = React.useState(false)

  const mergedLabels = React.useMemo<CarouselLabels>(
    () => ({ ...DEFAULT_LABELS, ...labels }),
    [labels],
  )

  React.useEffect(() => {
    const handleChange = () => {
      const active = document.fullscreenElement === sectionRef.current
      setFullscreen(active)
      if (active) viewportRef.current?.focus()
    }
    document.addEventListener('fullscreenchange', handleChange)
    return () => document.removeEventListener('fullscreenchange', handleChange)
  }, [])

  React.useEffect(() => {
    const timer = timerRef
    return () => clearTimeout(timer.current)
  }, [])

  const toggleFullscreen = React.useCallback(() => {
    const section = sectionRef.current
    if (!section) return
    if (document.fullscreenElement === section) {
      void document.exitFullscreen()
    } else {
      void section.requestFullscreen?.().catch(() => undefined)
    }
  }, [])

  const measure = React.useCallback(() => {
    const viewport = viewportRef.current
    if (!viewport) return
    const track = readTrack(viewport, horizontal, align, loop)
    targetsRef.current = track.targets
    setLayout((previous) =>
      previous.looping === track.looping &&
      previous.slideCount === track.slideCount &&
      previous.before === track.before &&
      samePages(previous.pages, track.pages)
        ? previous
        : {
            pages: track.pages,
            slideCount: track.slideCount,
            looping: track.looping,
            before: track.before,
          },
    )
    if (pendingRef.current !== null) return
    setCenter((previous) =>
      track.looping ? (previous ?? settledRef.current) : null,
    )
    setPage(nearest(track.targets, scrollOf(viewport, horizontal)))
  }, [horizontal, align, loop])

  React.useLayoutEffect(() => {
    const viewport = viewportRef.current
    if (!viewport || center === null) return
    const track = readTrack(viewport, horizontal, align, loop)
    targetsRef.current = track.targets
    if (pendingRef.current !== null) return
    const position = track.targets[center]
    if (position === undefined) return
    if (Math.abs(position - scrollOf(viewport, horizontal)) < 1) return
    scrollViewport(viewport, horizontal, position, 'instant')
  }, [center, layout.before, layout.slideCount, horizontal, align, loop])

  const follow = React.useCallback(() => {
    const viewport = viewportRef.current
    if (!viewport || pendingRef.current !== null) return
    setPage(nearest(targetsRef.current, scrollOf(viewport, horizontal)))
  }, [horizontal])

  const settle = React.useCallback(() => {
    const viewport = viewportRef.current
    if (!viewport || dragRef.current?.active) return
    pendingRef.current = null
    const settled = nearest(targetsRef.current, scrollOf(viewport, horizontal))
    setPage(settled)
    if (layout.looping) setCenter(settled)
    if (settled === settledRef.current) return
    settledRef.current = settled
    const slide = layout.pages[settled] ?? 0
    setAnnouncement(mergedLabels.status(slide + 1, layout.slideCount))
    onSlideChange?.(slide)
  }, [horizontal, layout, mergedLabels, onSlideChange])

  const scrollToPage = React.useCallback(
    (target: number) => {
      const viewport = viewportRef.current
      const position = targetsRef.current[target]
      if (!viewport || position === undefined) return
      setPage(target)
      if (Math.abs(position - scrollOf(viewport, horizontal)) < 1) return
      pendingRef.current = target
      scrollViewport(
        viewport,
        horizontal,
        position,
        prefersReducedMotion() ? 'instant' : 'smooth',
      )
    },
    [horizontal],
  )

  const step = React.useCallback(
    (direction: 1 | -1) => {
      const count = layout.pages.length
      if (count < 2) return
      const from = pendingRef.current ?? page
      if (!layout.looping) {
        const target = from + direction
        if (target < 0 || target > count - 1) return
        if (target === 0) nextRef.current?.focus()
        if (target === count - 1) previousRef.current?.focus()
        scrollToPage(target)
        return
      }
      const target = (from + direction + count) % count
      if (center !== null) {
        const ahead =
          orderOf(target, center, layout.before, count) -
          orderOf(from, center, layout.before, count)
        if (Math.sign(ahead) !== direction) return
      }
      scrollToPage(target)
    },
    [layout, page, center, scrollToPage],
  )

  const scrollPrevious = React.useCallback(() => step(-1), [step])
  const scrollNext = React.useCallback(() => step(1), [step])

  const viewportProps = React.useMemo<CarouselViewportProps>(() => {
    const pointAt = (event: React.PointerEvent) =>
      horizontal ? event.clientX : event.clientY

    const endDrag = (event: React.PointerEvent<HTMLDivElement>) => {
      const drag = dragRef.current
      if (!drag || event.pointerId !== drag.id) return
      dragRef.current = null
      if (!drag.active) return
      suppressClickRef.current = true
      const viewport = event.currentTarget
      const targets = targetsRef.current
      const count = layout.pages.length
      let target = nearest(targets, scrollOf(viewport, horizontal))
      if (
        target === drag.from &&
        Math.abs(drag.moved) >= sizeOf(viewport, horizontal) * 0.15
      ) {
        const next = drag.from + (drag.moved < 0 ? 1 : -1)
        target = layout.looping
          ? (next + count) % count
          : Math.min(count - 1, Math.max(0, next))
      }
      flushSync(() => setDragging(false))
      scrollToPage(target)
    }

    return {
      onPointerDown: (event) => {
        if (event.pointerType !== 'mouse' || event.button !== 0) return
        const viewport = event.currentTarget
        dragRef.current = {
          id: event.pointerId,
          start: pointAt(event),
          scroll: scrollOf(viewport, horizontal),
          from: nearest(targetsRef.current, scrollOf(viewport, horizontal)),
          moved: 0,
          active: false,
        }
      },
      onPointerMove: (event) => {
        const drag = dragRef.current
        if (!drag || event.pointerId !== drag.id) return
        drag.moved = pointAt(event) - drag.start
        const viewport = event.currentTarget
        if (!drag.active) {
          if (Math.abs(drag.moved) < 5) return
          drag.active = true
          flushSync(() => setDragging(true))
          viewport.setPointerCapture(event.pointerId)
        }
        event.preventDefault()
        if (horizontal) viewport.scrollLeft = drag.scroll - drag.moved
        else viewport.scrollTop = drag.scroll - drag.moved
      },
      onPointerUp: endDrag,
      onPointerCancel: endDrag,
      onClickCapture: (event) => {
        if (suppressClickRef.current) {
          suppressClickRef.current = false
          event.preventDefault()
          event.stopPropagation()
          return
        }
        const viewport = event.currentTarget
        const element = event.target as HTMLElement
        const slide = element.closest<HTMLElement>('[data-slot=carousel-slide]')
        if (!slide || slide.parentElement !== viewport) return
        const box = slide.getBoundingClientRect()
        const frame = viewport.getBoundingClientRect()
        const visible = horizontal
          ? box.left >= frame.left - 1 && box.right <= frame.right + 1
          : box.top >= frame.top - 1 && box.bottom <= frame.bottom + 1
        if (!visible) {
          event.preventDefault()
          const index = slideElements(viewport).indexOf(slide)
          scrollToPage(layout.pages.findLastIndex((first) => first <= index))
          return
        }
        if (!tapToMove || element.closest(CONTROLS)) return
        if (String(window.getSelection() ?? '')) return
        const along = horizontal
          ? (event.clientX - frame.left) / frame.width
          : (event.clientY - frame.top) / frame.height
        if (along < 1 / 3) step(-1)
        else if (along > 2 / 3) step(1)
      },
      onKeyDown: (event) => {
        if (event.target !== event.currentTarget) return
        const back = horizontal ? 'ArrowLeft' : 'ArrowUp'
        const forward = horizontal ? 'ArrowRight' : 'ArrowDown'
        if (event.key !== back && event.key !== forward) return
        event.preventDefault()
        step(event.key === back ? -1 : 1)
      },
      onScroll: () => {
        follow()
        if ('onscrollend' in window) return
        clearTimeout(timerRef.current)
        timerRef.current = setTimeout(settle, 150)
      },
      onScrollEnd: settle,
    }
  }, [horizontal, layout, tapToMove, step, scrollToPage, follow, settle])

  const pageCount = layout.pages.length
  const canScrollPrevious = pageCount > 1 && (layout.looping || page > 0)
  const canScrollNext =
    pageCount > 1 && (layout.looping || page < pageCount - 1)

  const config = React.useMemo<CarouselConfig>(
    () => ({ orientation, align, labels: mergedLabels }),
    [orientation, align, mergedLabels],
  )

  const context = React.useMemo<CarouselContextValue>(
    () => ({
      ...config,
      pages: layout.pages,
      page,
      slideCount: layout.slideCount,
      center,
      before: layout.before,
      dragging,
      canScrollPrevious,
      canScrollNext,
      scrollToPage,
      scrollPrevious,
      scrollNext,
      fullscreen,
      toggleFullscreen,
      measure,
      viewportProps,
      viewportRef,
      previousRef,
      nextRef,
    }),
    [
      config,
      layout,
      page,
      center,
      dragging,
      canScrollPrevious,
      canScrollNext,
      scrollToPage,
      scrollPrevious,
      scrollNext,
      fullscreen,
      toggleFullscreen,
      measure,
      viewportProps,
    ],
  )

  return (
    <CarouselConfigContext value={config}>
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
    </CarouselConfigContext>
  )
}

function CarouselContent({
  className,
  children,
  ...props
}: React.ComponentProps<'div'>) {
  const {
    labels,
    center,
    before,
    dragging,
    measure,
    viewportProps,
    viewportRef,
  } = useCarousel()
  const total = React.Children.toArray(children).length

  const positions = React.useMemo<CarouselSlidePosition[]>(
    () =>
      Array.from({ length: total }, (_, index) => ({
        index,
        total,
        order:
          center === null ? undefined : orderOf(index, center, before, total),
      })),
    [total, center, before],
  )

  React.useLayoutEffect(() => {
    const viewport = viewportRef.current
    if (!viewport) return
    const observer = new ResizeObserver(measure)
    observer.observe(viewport)
    slideElements(viewport).forEach((slide) => observer.observe(slide))
    return () => observer.disconnect()
  }, [measure, total, viewportRef])

  return (
    <div
      ref={viewportRef}
      data-slot="carousel-content"
      data-dragging={dragging ? '' : undefined}
      role="group"
      aria-label={labels.slides}
      tabIndex={0}
      className={cn(
        'relative col-start-1 row-start-1 flex min-h-0 min-w-0 group-data-fullscreen/carousel:h-full snap-mandatory gap-(--carousel-gap) [--carousel-gap:--spacing(4)] no-scrollbar outline-none touch-manipulation group-data-horizontal/carousel:snap-x group-data-horizontal/carousel:overflow-x-auto group-data-horizontal/carousel:overscroll-x-contain group-data-vertical/carousel:snap-y group-data-vertical/carousel:flex-col group-data-vertical/carousel:overflow-y-auto group-data-vertical/carousel:overscroll-y-contain focus-visible:ring-3 focus-visible:ring-ring/30 motion-safe:scroll-smooth pointer-fine:cursor-grab data-dragging:cursor-grabbing data-dragging:snap-none data-dragging:scroll-auto data-dragging:select-none',
        className,
      )}
      {...viewportProps}
      {...props}
    >
      {React.Children.toArray(children).map((child, index) => (
        <CarouselSlideContext
          key={React.isValidElement(child) ? (child.key ?? index) : index}
          value={positions[index]}
        >
          {child}
        </CarouselSlideContext>
      ))}
    </div>
  )
}

function CarouselSlide({
  className,
  style,
  ...props
}: React.ComponentProps<'div'>) {
  const config = React.useContext(CarouselConfigContext)
  const position = React.useContext(CarouselSlideContext)
  if (!config) {
    throw new Error('CarouselSlide must be used inside <Carousel>')
  }

  return (
    <div
      data-slot="carousel-slide"
      role="group"
      aria-roledescription="slide"
      aria-label={
        position
          ? config.labels.slide(position.index + 1, position.total)
          : undefined
      }
      style={
        position?.order === undefined
          ? style
          : { ...style, order: position.order }
      }
      className={cn(
        'min-h-0 min-w-0 shrink-0 grow-0 basis-[calc((100%_-_(var(--carousel-per-view,1)_-_1)_*_var(--carousel-gap))_/_var(--carousel-per-view,1))]',
        'group-data-fullscreen/carousel:flex group-data-fullscreen/carousel:h-full group-data-fullscreen/carousel:items-center group-data-fullscreen/carousel:justify-center group-data-fullscreen/carousel:[container-type:size]',
        'group-data-[aspect=video]/carousel:*:aspect-video group-data-[aspect=video]/carousel:*:w-full group-data-fullscreen/carousel:group-data-[aspect=video]/carousel:*:w-[min(100cqw,calc(100cqh*16/9))]',
        config.align === 'center' ? 'snap-center' : 'snap-start',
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
        'z-10 col-start-1 row-start-1 touch-manipulation rounded-full bg-background shadow-sm dark:bg-background dark:hover:bg-muted group-data-horizontal/carousel:ml-2 group-data-horizontal/carousel:self-center group-data-horizontal/carousel:justify-self-start group-data-vertical/carousel:mt-2 group-data-vertical/carousel:self-start group-data-vertical/carousel:justify-self-center',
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
        'z-10 col-start-1 row-start-1 touch-manipulation rounded-full bg-background shadow-sm dark:bg-background dark:hover:bg-muted group-data-horizontal/carousel:mr-2 group-data-horizontal/carousel:self-center group-data-horizontal/carousel:justify-self-end group-data-vertical/carousel:mb-2 group-data-vertical/carousel:self-end group-data-vertical/carousel:justify-self-center',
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
        'z-10 col-start-1 row-start-1 mt-2 mr-2 self-start justify-self-end rounded-full bg-background shadow-sm dark:bg-background dark:hover:bg-muted',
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
