import type { Meta, StoryObj } from '@storybook/nextjs'
import { expect, userEvent, waitFor, within } from 'storybook/test'
import { ThemeToggle } from '@/components/theme/ThemeToggle'

/**
 * The story is wrapped in the app ThemeProvider by the global preview
 * decorator, so the toggle is fully interactive here. Use the Storybook
 * toolbar "Theme" control to preview light vs. dark.
 */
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
    await userEvent.click(await body.findByRole('menuitem', { name: /dark/i }))
    await waitFor(() => expect(root).toHaveClass('dark'))

    await userEvent.click(canvas.getByRole('button', { name: /toggle theme/i }))
    await userEvent.click(await body.findByRole('menuitem', { name: /light/i }))
    await waitFor(() => expect(root).not.toHaveClass('dark'))
  },
}

export const Outline: Story = {
  args: { variant: 'outline' },
}
