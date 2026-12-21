import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { expect, within } from 'storybook/test'
import { AspectRatio } from '@/components/ui/aspect-ratio'
import { AspectRatioGuide } from './guides/AspectRatioGuide'

const meta = {
  title: 'UI/AspectRatio',
  component: AspectRatio,
  parameters: { layout: 'padded' },
} satisfies Meta<typeof AspectRatio>

export default meta
type Story = StoryObj<typeof meta>

const ratioOf = (element: Element) => {
  const box = element.getBoundingClientRect()
  return box.width / box.height
}

export const Guidelines: Story = {
  parameters: { layout: 'fullscreen' },
  args: { ratio: 1 },
  render: () => <AspectRatioGuide />,
}

export const Widescreen: Story = {
  args: { ratio: 16 / 9 },
  render: (args) => (
    <div className="w-80">
      <AspectRatio {...args} className="overflow-hidden rounded-xl bg-muted">
        <div
          role="img"
          aria-label="Video placeholder"
          className="flex size-full items-center justify-center text-sm text-muted-foreground"
        >
          16:9
        </div>
      </AspectRatio>
    </div>
  ),
  play: async ({ canvasElement }) => {
    within(canvasElement).getByRole('img', { name: 'Video placeholder' })
    const box = canvasElement.querySelector('[data-slot=aspect-ratio]')!
    await expect(Math.abs(ratioOf(box) - 16 / 9)).toBeLessThan(0.02)
  },
}

export const Square: Story = {
  args: { ratio: 1 },
  render: (args) => (
    <div className="w-48">
      <AspectRatio {...args} className="rounded-xl bg-muted" />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const box = canvasElement.querySelector('[data-slot=aspect-ratio]')!
    await expect(Math.abs(ratioOf(box) - 1)).toBeLessThan(0.02)
  },
}

export const Portrait: Story = {
  args: { ratio: 3 / 4 },
  render: (args) => (
    <div className="w-48">
      <AspectRatio {...args} className="rounded-xl bg-muted" />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const box = canvasElement.querySelector('[data-slot=aspect-ratio]')!
    await expect(Math.abs(ratioOf(box) - 3 / 4)).toBeLessThan(0.02)
  },
}
