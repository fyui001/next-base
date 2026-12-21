import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import Image from 'next/image'
import { expect, userEvent, waitFor, within } from 'storybook/test'
import {
  Carousel,
  CarouselContent,
  CarouselFullscreen,
  CarouselMarkers,
  CarouselNext,
  CarouselPrevious,
  CarouselSlide,
} from '@/components/ui/carousel'
import dawnMountains from '../assets/carousel/dawn-mountains.svg'
import forestPath from '../assets/carousel/forest-path.svg'
import nightCity from '../assets/carousel/night-city.svg'
import openSea from '../assets/carousel/open-sea.svg'
import { CarouselGuide } from './guides/CarouselGuide'

const meta = {
  title: 'UI/Carousel',
  component: Carousel,
  parameters: { layout: 'padded' },
} satisfies Meta<typeof Carousel>

export default meta
type Story = StoryObj<typeof meta>

export const Guidelines: Story = {
  parameters: { layout: 'fullscreen' },
  render: () => <CarouselGuide />,
}

const PLANS = ['Starter', 'Team', 'Business', 'Enterprise', 'Education']

function Panel({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-56 items-center justify-center rounded-2xl bg-muted text-lg font-medium">
      {children}
    </div>
  )
}

const settled = { timeout: 4000 }

export const Default: Story = {
  render: () => (
    <Carousel aria-label="Plans" className="mx-auto w-full max-w-2xl">
      <CarouselPrevious />
      <CarouselNext />
      <CarouselContent>
        {PLANS.map((plan) => (
          <CarouselSlide key={plan}>
            <Panel>{plan}</Panel>
          </CarouselSlide>
        ))}
      </CarouselContent>
      <CarouselMarkers />
    </Carousel>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const previous = canvas.getByRole('button', { name: 'Previous slide' })
    const next = canvas.getByRole('button', { name: 'Next slide' })
    const status = canvas.getByRole('status')

    await waitFor(() =>
      expect(
        canvas.getByRole('button', { name: 'Go to slide 1' }),
      ).toHaveAttribute('aria-current', 'true'),
    )
    await expect(previous).toBeDisabled()
    await expect(status).toBeEmptyDOMElement()
    await expect(
      canvas.getByRole('group', { name: '2 of 5' }),
    ).toHaveTextContent('Team')

    await userEvent.click(next)
    await expect(
      canvas.getByRole('button', { name: 'Go to slide 2' }),
    ).toHaveAttribute('aria-current', 'true')
    await waitFor(
      () => expect(status).toHaveTextContent('Slide 2 of 5'),
      settled,
    )
    await expect(previous).toBeEnabled()

    await userEvent.click(canvas.getByRole('button', { name: 'Go to slide 5' }))
    await waitFor(
      () => expect(status).toHaveTextContent('Slide 5 of 5'),
      settled,
    )
    await expect(next).toBeDisabled()

    await userEvent.click(previous)
    await waitFor(
      () => expect(status).toHaveTextContent('Slide 4 of 5'),
      settled,
    )
  },
}

export const FocusMovesWhenAButtonTurnsOff: Story = {
  ...Default,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const previous = canvas.getByRole('button', { name: 'Previous slide' })
    const next = canvas.getByRole('button', { name: 'Next slide' })
    await waitFor(() => expect(next).toBeEnabled())

    await userEvent.click(canvas.getByRole('button', { name: 'Go to slide 4' }))
    await waitFor(
      () =>
        expect(canvas.getByRole('status')).toHaveTextContent('Slide 4 of 5'),
      settled,
    )
    next.focus()
    await userEvent.keyboard('{Enter}')
    await waitFor(() => expect(next).toBeDisabled(), settled)
    await expect(previous).toHaveFocus()
  },
}

export const Loop: Story = {
  render: () => (
    <Carousel aria-label="Plans" loop className="mx-auto w-full max-w-2xl">
      <CarouselPrevious />
      <CarouselNext />
      <CarouselContent>
        {PLANS.map((plan) => (
          <CarouselSlide key={plan}>
            <Panel>{plan}</Panel>
          </CarouselSlide>
        ))}
      </CarouselContent>
      <CarouselMarkers />
    </Carousel>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const previous = canvas.getByRole('button', { name: 'Previous slide' })
    const next = canvas.getByRole('button', { name: 'Next slide' })
    const status = canvas.getByRole('status')
    const slides = canvas.getByRole('group', { name: 'Slides' })
    const left = (name: string) =>
      canvas.getByRole('group', { name }).getBoundingClientRect().left
    await waitFor(() => expect(previous).toBeEnabled())
    await expect(left('5 of 5')).toBeLessThan(left('1 of 5'))

    await userEvent.click(previous)
    await waitFor(
      () => expect(status).toHaveTextContent('Slide 5 of 5'),
      settled,
    )
    await expect(left('1 of 5')).toBeGreaterThan(left('5 of 5'))

    for (const expected of [1, 2, 3, 4, 5, 1]) {
      const before = slides.scrollLeft
      await userEvent.click(next)
      await waitFor(
        () => expect(status).toHaveTextContent(`Slide ${expected} of 5`),
        settled,
      )
      await expect(
        canvas
          .getByRole('group', { name: `${expected} of 5` })
          .getBoundingClientRect().left,
      ).toBeGreaterThanOrEqual(slides.getBoundingClientRect().left - 1)
      await expect(before).toBeGreaterThan(-1)
    }
  },
}

export const LoopByDragging: Story = {
  ...Loop,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const slides = canvas.getByRole('group', { name: 'Slides' })
    const status = canvas.getByRole('status')
    await waitFor(() =>
      expect(
        canvas.getByRole('button', { name: 'Previous slide' }),
      ).toBeEnabled(),
    )
    const box = slides.getBoundingClientRect()
    const y = box.top + box.height / 2
    const drag = async (from: number, to: number) => {
      await userEvent.pointer([
        {
          keys: '[MouseLeft>]',
          target: slides,
          coords: { clientX: from, clientY: y },
        },
        { target: slides, coords: { clientX: (from + to) / 2, clientY: y } },
        { target: slides, coords: { clientX: to, clientY: y } },
        {
          keys: '[/MouseLeft]',
          target: slides,
          coords: { clientX: to, clientY: y },
        },
      ])
    }
    const near = box.left + box.width * 0.2
    const far = box.left + box.width * 0.8

    await drag(near, far)
    await waitFor(
      () => expect(status).toHaveTextContent('Slide 5 of 5'),
      settled,
    )
    await drag(far, near)
    await waitFor(
      () => expect(status).toHaveTextContent('Slide 1 of 5'),
      settled,
    )
    await drag(far, near)
    await waitFor(
      () => expect(status).toHaveTextContent('Slide 2 of 5'),
      settled,
    )
  },
}

export const SeveralPerView: Story = {
  render: () => (
    <Carousel
      aria-label="Plans"
      perView={3}
      className="mx-auto w-full max-w-4xl"
    >
      <CarouselPrevious />
      <CarouselNext />
      <CarouselContent>
        {PLANS.map((plan) => (
          <CarouselSlide key={plan}>
            <Panel>{plan}</Panel>
          </CarouselSlide>
        ))}
      </CarouselContent>
      <CarouselMarkers />
    </Carousel>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const next = canvas.getByRole('button', { name: 'Next slide' })
    await waitFor(() => expect(next).toBeEnabled())
    await expect(
      canvasElement.querySelectorAll('[data-slot=carousel-marker]'),
    ).toHaveLength(3)

    await userEvent.click(next)
    await userEvent.click(next)
    await waitFor(
      () =>
        expect(canvas.getByRole('status')).toHaveTextContent('Slide 3 of 5'),
      settled,
    )
    await expect(next).toBeDisabled()
  },
}

export const Peek: Story = {
  render: () => (
    <Carousel
      aria-label="Plans"
      align="center"
      className="mx-auto w-full max-w-2xl"
    >
      <CarouselPrevious />
      <CarouselNext />
      <CarouselContent>
        {PLANS.map((plan) => (
          <CarouselSlide key={plan} className="basis-4/5">
            <Panel>{plan}</Panel>
          </CarouselSlide>
        ))}
      </CarouselContent>
      <CarouselMarkers />
    </Carousel>
  ),
}

export const Vertical: Story = {
  render: () => (
    <Carousel
      aria-label="Plans"
      orientation="vertical"
      className="mx-auto w-full max-w-md"
    >
      <CarouselPrevious />
      <CarouselNext />
      <CarouselContent className="h-56">
        {PLANS.map((plan) => (
          <CarouselSlide key={plan}>
            <Panel>{plan}</Panel>
          </CarouselSlide>
        ))}
      </CarouselContent>
      <CarouselMarkers />
    </Carousel>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const next = canvas.getByRole('button', { name: 'Next slide' })
    await waitFor(() => expect(next).toBeEnabled())
    await userEvent.click(next)
    await waitFor(
      () =>
        expect(canvas.getByRole('status')).toHaveTextContent('Slide 2 of 5'),
      settled,
    )
  },
}

export const KeyboardScroll: Story = {
  ...Default,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const slides = canvas.getByRole('group', { name: 'Slides' })
    await waitFor(() =>
      expect(canvas.getByRole('button', { name: 'Next slide' })).toBeEnabled(),
    )
    slides.focus()
    slides.scrollTo({ left: slides.clientWidth + 16 })
    await waitFor(
      () =>
        expect(canvas.getByRole('status')).toHaveTextContent('Slide 2 of 5'),
      settled,
    )
    await expect(
      canvas.getByRole('button', { name: 'Go to slide 2' }),
    ).toHaveAttribute('aria-current', 'true')
  },
}

export const JapaneseLabels: Story = {
  render: () => (
    <Carousel
      aria-label="料金プラン"
      className="mx-auto w-full max-w-2xl"
      labels={{
        previous: '前へ',
        next: '次へ',
        slides: 'スライド',
        markers: 'スライドを選ぶ',
        slide: (position, total) => `${total} 枚中 ${position} 枚目`,
        goTo: (position) => `${position} 枚目へ`,
        status: (position, total) => `${total} 枚中 ${position} 枚目`,
      }}
    >
      <CarouselPrevious />
      <CarouselNext />
      <CarouselContent>
        {['スターター', 'チーム', 'ビジネス'].map((plan) => (
          <CarouselSlide key={plan}>
            <Panel>{plan}</Panel>
          </CarouselSlide>
        ))}
      </CarouselContent>
      <CarouselMarkers />
    </Carousel>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const next = canvas.getByRole('button', { name: '次へ' })
    await waitFor(() => expect(next).toBeEnabled())
    await userEvent.click(next)
    await waitFor(
      () =>
        expect(canvas.getByRole('status')).toHaveTextContent('3 枚中 2 枚目'),
      settled,
    )
  },
}

export const MouseDrag: Story = {
  ...Default,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const slides = canvas.getByRole('group', { name: 'Slides' })
    const status = canvas.getByRole('status')
    await waitFor(() =>
      expect(canvas.getByRole('button', { name: 'Next slide' })).toBeEnabled(),
    )
    const box = slides.getBoundingClientRect()
    const y = box.top + box.height / 2
    const startX = box.left + box.width * 0.7

    await userEvent.pointer([
      {
        keys: '[MouseLeft>]',
        target: slides,
        coords: { clientX: startX, clientY: y },
      },
      { target: slides, coords: { clientX: startX - 80, clientY: y } },
      { target: slides, coords: { clientX: startX - 240, clientY: y } },
      {
        keys: '[/MouseLeft]',
        target: slides,
        coords: { clientX: startX - 240, clientY: y },
      },
    ])
    await waitFor(
      () => expect(status).toHaveTextContent('Slide 2 of 5'),
      settled,
    )
    await expect(String(getSelection())).toBe('')
  },
}

export const PressAPeekingSlide: Story = {
  ...Peek,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const status = canvas.getByRole('status')
    await waitFor(() =>
      expect(canvas.getByRole('button', { name: 'Next slide' })).toBeEnabled(),
    )
    await userEvent.click(canvas.getByRole('group', { name: '2 of 5' }))
    await waitFor(
      () => expect(status).toHaveTextContent('Slide 2 of 5'),
      settled,
    )
    const frame = canvas
      .getByRole('group', { name: 'Slides' })
      .getBoundingClientRect()
    await userEvent.pointer({
      keys: '[MouseLeft]',
      target: canvas.getByRole('group', { name: '2 of 5' }),
      coords: {
        clientX: frame.left + frame.width / 2,
        clientY: frame.top + frame.height / 2,
      },
    })
    await new Promise((resolve) => setTimeout(resolve, 600))
    await expect(status).toHaveTextContent('Slide 2 of 5')
  },
}

const DECK = [
  {
    kicker: 'Quarterly review',
    title: 'Q3 2026 results',
    body: 'Product, growth and the plan for next quarter',
  },
  {
    kicker: 'Agenda',
    title: 'What we cover today',
    points: ['Where revenue came from', 'What slowed us down', 'Next quarter'],
  },
  {
    kicker: 'Revenue',
    title: '+18% from last quarter',
    bars: [40, 55, 62, 74, 88],
  },
  {
    kicker: 'Risks',
    title: 'What slowed us down',
    points: ['Hiring took longer', 'Two launches moved', 'Support load grew'],
  },
  {
    kicker: 'Next',
    title: 'Plan for Q4',
    body: 'Ship the new billing, close the hiring gap, cut response time in half',
  },
]

function DeckSlide({ slide }: { slide: (typeof DECK)[number] }) {
  return (
    <article className="@container flex flex-col justify-between gap-[3cqw] rounded-2xl border bg-card px-[max(3.5rem,6cqw)] py-[max(1.5rem,5cqw)] text-card-foreground">
      <div className="flex flex-col gap-[1cqw]">
        <p className="text-[max(0.75rem,1.6cqw)] font-medium text-muted-foreground">
          {slide.kicker}
        </p>
        <h2 className="font-heading text-[max(1.25rem,4.5cqw)] leading-tight font-medium">
          {slide.title}
        </h2>
      </div>
      {'body' in slide && slide.body ? (
        <p className="text-[max(0.875rem,2.2cqw)] text-muted-foreground">
          {slide.body}
        </p>
      ) : null}
      {'points' in slide && slide.points ? (
        <ul className="flex flex-col gap-[1.2cqw] text-[max(0.875rem,2.6cqw)]">
          {slide.points.map((point) => (
            <li key={point} className="flex items-center gap-3">
              <span className="size-[max(0.5rem,0.8cqw)] shrink-0 rounded-full bg-primary" />
              {point}
            </li>
          ))}
        </ul>
      ) : null}
      {'bars' in slide && slide.bars ? (
        <div className="flex h-1/2 items-end gap-[2cqw]">
          {slide.bars.map((value, index) => (
            <div
              key={index}
              style={{ height: `${value}%` }}
              className="flex-1 rounded-t-lg bg-primary"
            />
          ))}
        </div>
      ) : null}
    </article>
  )
}

export const Presentation: Story = {
  parameters: { layout: 'fullscreen' },
  render: () => (
    <div className="p-4 sm:p-8">
      <Carousel
        aria-label="Q3 2026 results"
        aspect="video"
        className="mx-auto w-full max-w-[calc((100dvh-8rem)*16/9)]"
      >
        <CarouselPrevious size="icon-lg" />
        <CarouselNext size="icon-lg" />
        <CarouselFullscreen size="icon-lg" />
        <CarouselContent>
          {DECK.map((slide) => (
            <CarouselSlide key={slide.title}>
              <DeckSlide slide={slide} />
            </CarouselSlide>
          ))}
        </CarouselContent>
        <CarouselMarkers />
      </Carousel>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const next = canvas.getByRole('button', { name: 'Next slide' })
    const status = canvas.getByRole('status')
    await waitFor(() => expect(next).toBeEnabled())
    await expect(
      canvas.getByRole('button', { name: 'Full screen' }),
    ).toBeInTheDocument()

    await userEvent.click(next)
    await waitFor(
      () => expect(status).toHaveTextContent('Slide 2 of 5'),
      settled,
    )
  },
}

export const TapTheSides: Story = {
  ...Presentation,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const status = canvas.getByRole('status')
    const slides = canvas.getByRole('group', { name: 'Slides' })
    await waitFor(() =>
      expect(canvas.getByRole('button', { name: 'Next slide' })).toBeEnabled(),
    )
    const box = slides.getBoundingClientRect()
    const y = box.top + box.height / 2
    const press = (x: number) =>
      userEvent.pointer({
        keys: '[MouseLeft]',
        target: canvas.getByRole('group', { name: '1 of 5' }),
        coords: { clientX: x, clientY: y },
      })

    await press(box.left + box.width * 0.9)
    await waitFor(
      () => expect(status).toHaveTextContent('Slide 2 of 5'),
      settled,
    )
    const pressSlide = (name: string, x: number) =>
      userEvent.pointer({
        keys: '[MouseLeft]',
        target: canvas.getByRole('group', { name }),
        coords: { clientX: x, clientY: y },
      })
    await pressSlide('2 of 5', box.left + box.width * 0.5)
    await new Promise((resolve) => setTimeout(resolve, 600))
    await expect(status).toHaveTextContent('Slide 2 of 5')
    await pressSlide('2 of 5', box.left + box.width * 0.1)
    await waitFor(
      () => expect(status).toHaveTextContent('Slide 1 of 5'),
      settled,
    )
  },
}

export const ArrowKeys: Story = {
  ...Presentation,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const status = canvas.getByRole('status')
    const slides = canvas.getByRole('group', { name: 'Slides' })
    await waitFor(() =>
      expect(canvas.getByRole('button', { name: 'Next slide' })).toBeEnabled(),
    )
    slides.focus()
    await userEvent.keyboard('{ArrowRight}')
    await waitFor(
      () => expect(status).toHaveTextContent('Slide 2 of 5'),
      settled,
    )
    await userEvent.keyboard('{ArrowRight}')
    await waitFor(
      () => expect(status).toHaveTextContent('Slide 3 of 5'),
      settled,
    )
    await userEvent.keyboard('{ArrowLeft}')
    await waitFor(
      () => expect(status).toHaveTextContent('Slide 2 of 5'),
      settled,
    )
  },
}

const QUOTES = [
  {
    text: 'Setup took an afternoon.',
    name: 'Aiko Tanaka',
    role: 'Engineering manager',
  },
  {
    text: 'We moved our whole admin screen to it in a week. The table, the forms and the dark theme all came ready, so the team spent the time on what our customers asked for instead of on buttons.',
    name: 'Daniel Okafor',
    role: 'Product lead',
  },
  {
    text: 'The guidelines answered most of our review questions before anyone asked them.',
    name: 'Mei Lin',
    role: 'Designer',
  },
  {
    text: 'Keyboard support worked on the first try, which almost never happens.',
    name: 'Sven Larsson',
    role: 'Accessibility tester',
  },
]

export const TextOnly: Story = {
  render: () => (
    <Carousel aria-label="What teams say" className="mx-auto w-full max-w-3xl">
      <CarouselPrevious />
      <CarouselNext />
      <CarouselContent>
        {QUOTES.map((quote) => (
          <CarouselSlide key={quote.name}>
            <figure className="flex h-full flex-col justify-between gap-6 rounded-2xl border bg-card p-8 sm:p-10">
              <blockquote className="text-lg leading-relaxed text-pretty sm:text-xl">
                {quote.text}
              </blockquote>
              <figcaption className="text-sm">
                <span className="font-semibold">{quote.name}</span>
                <span className="text-muted-foreground"> · {quote.role}</span>
              </figcaption>
            </figure>
          </CarouselSlide>
        ))}
      </CarouselContent>
      <CarouselMarkers />
    </Carousel>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const status = canvas.getByRole('status')
    const next = canvas.getByRole('button', { name: 'Next slide' })
    await waitFor(() => expect(next).toBeEnabled())
    const heights = Array.from(
      canvasElement.querySelectorAll('figure'),
      (figure) => figure.getBoundingClientRect().height,
    )
    await expect(new Set(heights).size).toBe(1)

    await userEvent.click(next)
    await waitFor(
      () => expect(status).toHaveTextContent('Slide 2 of 4'),
      settled,
    )
  },
}

const PHOTOS = [
  {
    image: dawnMountains,
    alt: 'Purple mountain ridges under an orange dawn sky',
    caption: 'Dawn over the ridges',
  },
  {
    image: openSea,
    alt: 'A small sailboat on a calm blue sea',
    caption: 'A calm day at sea',
  },
  {
    image: forestPath,
    alt: 'A sandy path running between pine trees',
    caption: 'The path through the pines',
  },
  {
    image: nightCity,
    alt: 'City buildings with lit windows under a crescent moon',
    caption: 'The city after dark',
  },
]

export const Images: Story = {
  render: () => (
    <Carousel aria-label="Trip photos" className="mx-auto w-full max-w-4xl">
      <CarouselPrevious />
      <CarouselNext />
      <CarouselFullscreen />
      <CarouselContent>
        {PHOTOS.map((photo) => (
          <CarouselSlide key={photo.caption}>
            <figure className="grid gap-3">
              <Image
                src={photo.image}
                alt={photo.alt}
                sizes="(min-width: 56rem) 56rem, 100vw"
                draggable={false}
                className="aspect-video w-full rounded-2xl object-cover"
              />
              <figcaption className="text-sm text-muted-foreground">
                {photo.caption}
              </figcaption>
            </figure>
          </CarouselSlide>
        ))}
      </CarouselContent>
      <CarouselMarkers />
    </Carousel>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const status = canvas.getByRole('status')
    const next = canvas.getByRole('button', { name: 'Next slide' })
    await waitFor(() => expect(next).toBeEnabled())
    const first = canvas.getByRole('img', { name: PHOTOS[0].alt })
    await expect(first).toHaveAttribute('width')
    await expect(first).toHaveAttribute('height')
    await waitFor(() =>
      expect((first as HTMLImageElement).naturalWidth).toBeGreaterThan(0),
    )

    canvas.getByRole('group', { name: 'Slides' }).focus()
    await userEvent.keyboard('{ArrowRight}')
    await waitFor(
      () => expect(status).toHaveTextContent('Slide 2 of 4'),
      settled,
    )
  },
}
