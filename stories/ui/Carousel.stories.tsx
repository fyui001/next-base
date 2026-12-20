import type { Meta, StoryObj } from '@storybook/nextjs'
import { expect, userEvent, waitFor, within } from 'storybook/test'
import {
  Carousel,
  CarouselContent,
  CarouselMarkers,
  CarouselNext,
  CarouselPrevious,
  CarouselSlide,
} from '@/components/ui/carousel'
import { CarouselGuide } from './guides/CarouselGuide'

const meta = {
  title: 'UI/Carousel',
  component: Carousel,
  parameters: { layout: 'centered' },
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
    <div className="flex h-40 items-center justify-center rounded-2xl bg-muted text-lg font-medium">
      {children}
    </div>
  )
}

const settled = { timeout: 4000 }

export const Default: Story = {
  render: () => (
    <Carousel aria-label="Plans" className="w-80">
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
    <Carousel aria-label="Plans" loop className="w-80">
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
    const status = canvas.getByRole('status')
    await waitFor(() => expect(previous).toBeEnabled())

    await userEvent.click(previous)
    await waitFor(
      () => expect(status).toHaveTextContent('Slide 5 of 5'),
      settled,
    )
    await userEvent.click(canvas.getByRole('button', { name: 'Next slide' }))
    await waitFor(
      () => expect(status).toHaveTextContent('Slide 1 of 5'),
      settled,
    )
  },
}

export const SeveralPerView: Story = {
  render: () => (
    <Carousel aria-label="Plans" perView={3} className="w-xl">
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
    <Carousel aria-label="Plans" align="center" className="w-96">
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
    <Carousel aria-label="Plans" orientation="vertical" className="w-64">
      <CarouselPrevious />
      <CarouselNext />
      <CarouselContent className="h-40">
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
      className="w-80"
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
      { target: slides, coords: { clientX: startX - 40, clientY: y } },
      { target: slides, coords: { clientX: startX - 120, clientY: y } },
      {
        keys: '[/MouseLeft]',
        target: slides,
        coords: { clientX: startX - 120, clientY: y },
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
    await userEvent.click(canvas.getByRole('group', { name: '2 of 5' }))
    await expect(status).toHaveTextContent('Slide 2 of 5')
  },
}
