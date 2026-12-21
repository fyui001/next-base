import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { expect, userEvent, waitFor, within } from 'storybook/test'
import { ThemeToggle } from '@/components/theme/ThemeToggle'

const meta = {
  title: 'Theme/ThemeToggle',
  component: ThemeToggle,
  parameters: { layout: 'centered' },
} satisfies Meta<typeof ThemeToggle>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const SwitchesTheme: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const body = within(canvasElement.ownerDocument.body)
    const root = canvasElement.ownerDocument.documentElement

    await userEvent.click(canvas.getByRole('button', { name: /toggle theme/i }))
    await userEvent.click(
      await body.findByRole('menuitemradio', { name: /dark/i }),
    )
    await waitFor(() => expect(root).toHaveClass('dark'))

    await userEvent.click(canvas.getByRole('button', { name: /toggle theme/i }))
    await expect(
      await body.findByRole('menuitemradio', { name: /dark/i }),
    ).toHaveAttribute('aria-checked', 'true')
    await userEvent.click(
      await body.findByRole('menuitemradio', { name: /light/i }),
    )
    await waitFor(() => expect(root).not.toHaveClass('dark'))
  },
}

export const Outline: Story = {
  args: { variant: 'outline' },
}
