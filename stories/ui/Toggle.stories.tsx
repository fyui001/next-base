import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { BoldIcon, BookmarkIcon, ItalicIcon } from 'lucide-react'
import { expect, userEvent, within } from 'storybook/test'
import { Toggle } from '@/components/ui/toggle'
import { ToggleGuide } from './guides/ToggleGuide'

const meta = {
  title: 'UI/Toggle',
  component: Toggle,
  parameters: { layout: 'centered' },
} satisfies Meta<typeof Toggle>

export default meta
type Story = StoryObj<typeof meta>

export const Guidelines: Story = {
  parameters: { layout: 'fullscreen' },
  render: () => <ToggleGuide />,
}

export const Default: Story = {
  render: () => (
    <Toggle aria-label="Bold">
      <BoldIcon />
    </Toggle>
  ),
  play: async ({ canvasElement }) => {
    const toggle = within(canvasElement).getByRole('button', { name: 'Bold' })
    await expect(toggle).toHaveAttribute('aria-pressed', 'false')

    await userEvent.tab()
    await expect(toggle).toHaveFocus()
    await userEvent.keyboard(' ')
    await expect(toggle).toHaveAttribute('aria-pressed', 'true')
    await userEvent.keyboard('{Enter}')
    await expect(toggle).toHaveAttribute('aria-pressed', 'false')
  },
}

export const Outline: Story = {
  render: () => (
    <Toggle variant="outline" aria-label="Italic" defaultPressed>
      <ItalicIcon />
    </Toggle>
  ),
  play: async ({ canvasElement }) => {
    const toggle = within(canvasElement).getByRole('button', {
      name: 'Italic',
    })
    await expect(toggle).toHaveAttribute('aria-pressed', 'true')
    await userEvent.tab()
    await userEvent.keyboard(' ')
    await expect(toggle).toHaveAttribute('aria-pressed', 'false')
  },
}

export const WithText: Story = {
  render: () => (
    <Toggle variant="outline">
      <BookmarkIcon data-icon="inline-start" />
      Bookmark
    </Toggle>
  ),
  play: async ({ canvasElement }) => {
    const toggle = within(canvasElement).getByRole('button', {
      name: 'Bookmark',
    })
    await userEvent.tab()
    await userEvent.keyboard('{Enter}')
    await expect(toggle).toHaveAttribute('aria-pressed', 'true')
  },
}

export const Sizes: Story = {
  render: () => (
    <div className="flex items-center gap-2">
      <Toggle variant="outline" size="sm" aria-label="Bold small">
        <BoldIcon />
      </Toggle>
      <Toggle variant="outline" aria-label="Bold default">
        <BoldIcon />
      </Toggle>
      <Toggle variant="outline" size="lg" aria-label="Bold large">
        <BoldIcon />
      </Toggle>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const heights = ['Bold small', 'Bold default', 'Bold large'].map(
      (name) =>
        canvas.getByRole('button', { name }).getBoundingClientRect().height,
    )
    await expect(heights[0]).toBeLessThan(heights[1])
    await expect(heights[1]).toBeLessThan(heights[2])
  },
}

export const Disabled: Story = {
  render: () => (
    <div className="flex items-center gap-2">
      <Toggle aria-label="Bold" disabled>
        <BoldIcon />
      </Toggle>
      <Toggle aria-label="Italic">
        <ItalicIcon />
      </Toggle>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByRole('button', { name: 'Bold' })).toBeDisabled()
    await userEvent.tab()
    await expect(canvas.getByRole('button', { name: 'Italic' })).toHaveFocus()
  },
}
