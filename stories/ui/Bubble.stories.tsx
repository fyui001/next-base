import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { expect, fn, userEvent, within } from 'storybook/test'
import { ThumbsUpIcon } from 'lucide-react'
import {
  Bubble,
  BubbleContent,
  BubbleGroup,
  BubbleReactions,
} from '@/components/ui/bubble'
import { BubbleGuide } from './guides/BubbleGuide'

const meta = {
  title: 'UI/Bubble',
  component: Bubble,
  parameters: { layout: 'padded' },
} satisfies Meta<typeof Bubble>

export default meta
type Story = StoryObj<typeof meta>

const VARIANTS = [
  'default',
  'secondary',
  'muted',
  'tinted',
  'outline',
  'ghost',
  'destructive',
] as const

export const Guidelines: Story = {
  parameters: { layout: 'fullscreen' },
  render: () => <BubbleGuide />,
}

export const Variants: Story = {
  render: () => (
    <BubbleGroup className="mx-auto max-w-md">
      {VARIANTS.map((variant) => (
        <Bubble key={variant} variant={variant}>
          <BubbleContent>{variant}</BubbleContent>
        </Bubble>
      ))}
    </BubbleGroup>
  ),
  play: async ({ canvasElement }) => {
    const bubbles = canvasElement.querySelectorAll('[data-slot=bubble]')
    await expect(bubbles).toHaveLength(VARIANTS.length)
    await expect(bubbles[6]).toHaveAttribute('data-variant', 'destructive')
  },
}

export const Aligned: Story = {
  render: () => (
    <BubbleGroup className="mx-auto max-w-md">
      <Bubble align="end">
        <BubbleContent>Is the report ready?</BubbleContent>
      </Bubble>
      <Bubble variant="muted">
        <BubbleContent>Yes, I sent it a minute ago.</BubbleContent>
      </Bubble>
    </BubbleGroup>
  ),
  play: async ({ canvasElement }) => {
    const bubbles = canvasElement.querySelectorAll('[data-slot=bubble]')
    await expect(bubbles[0]).toHaveAttribute('data-align', 'end')
    await expect(bubbles[0]).toHaveTextContent('Is the report ready?')
  },
}

const pickSuggestion = fn()

export const AsButton: Story = {
  render: () => (
    <BubbleGroup className="mx-auto max-w-md">
      <Bubble variant="outline">
        <BubbleContent
          render={<button type="button" onClick={() => pickSuggestion()} />}
        >
          Show me last month instead
        </BubbleContent>
      </Bubble>
    </BubbleGroup>
  ),
  play: async ({ canvasElement }) => {
    pickSuggestion.mockClear()
    const canvas = within(canvasElement)
    const button = canvas.getByRole('button', {
      name: 'Show me last month instead',
    })
    await userEvent.tab()
    await expect(button).toHaveFocus()
    await userEvent.keyboard('{Enter}')
    await userEvent.keyboard(' ')
    await expect(pickSuggestion).toHaveBeenCalledTimes(2)
  },
}

export const WithReactions: Story = {
  render: () => (
    <BubbleGroup className="mx-auto max-w-md pb-6">
      <Bubble variant="secondary">
        <BubbleContent>We hit the target this week.</BubbleContent>
        <BubbleReactions role="img" aria-label="Reactions: thumbs up, 3">
          <ThumbsUpIcon aria-hidden className="size-3.5" />
          <span aria-hidden>3</span>
        </BubbleReactions>
      </Bubble>
    </BubbleGroup>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(
      canvas.getByRole('img', { name: 'Reactions: thumbs up, 3' }),
    ).toBeInTheDocument()
  },
}

export const LongText: Story = {
  render: () => (
    <BubbleGroup className="mx-auto max-w-md">
      <Bubble variant="muted">
        <BubbleContent>
          A long answer wraps inside the bubble and the bubble stops at eighty
          percent of the row, so that the side it belongs to stays clear even
          when the text runs over several lines on a phone.
        </BubbleContent>
      </Bubble>
    </BubbleGroup>
  ),
  play: async ({ canvasElement }) => {
    const bubble = canvasElement.querySelector(
      '[data-slot=bubble]',
    ) as HTMLElement
    const group = bubble.parentElement as HTMLElement
    await expect(bubble.offsetWidth).toBeLessThanOrEqual(
      group.offsetWidth * 0.8 + 1,
    )
  },
}
