import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { CommandIcon } from 'lucide-react'
import { expect, within } from 'storybook/test'
import { Kbd, KbdGroup } from '@/components/ui/kbd'
import { KbdGuide } from './guides/KbdGuide'

const meta = {
  title: 'UI/Kbd',
  component: Kbd,
  parameters: { layout: 'centered' },
} satisfies Meta<typeof Kbd>

export default meta
type Story = StoryObj<typeof meta>

export const Guidelines: Story = {
  parameters: { layout: 'fullscreen' },
  render: () => <KbdGuide />,
}

export const Default: Story = {
  render: () => <Kbd>Esc</Kbd>,
  play: async ({ canvasElement }) => {
    const key = canvasElement.querySelector('kbd')
    await expect(key).toHaveTextContent('Esc')
    await expect(key).toHaveAttribute('data-slot', 'kbd')
  },
}

export const Combination: Story = {
  render: () => (
    <KbdGroup>
      <Kbd>Ctrl</Kbd>
      <span aria-hidden>+</span>
      <Kbd>K</Kbd>
    </KbdGroup>
  ),
  play: async ({ canvasElement }) => {
    const group = canvasElement.querySelector('[data-slot=kbd-group]')
    await expect(group?.tagName).toBe('KBD')
    await expect(group?.querySelectorAll('[data-slot=kbd]')).toHaveLength(2)
  },
}

export const WithIcon: Story = {
  render: () => (
    <KbdGroup>
      <Kbd>
        <CommandIcon aria-hidden />
        <span className="sr-only">Command</span>
      </Kbd>
      <Kbd>K</Kbd>
    </KbdGroup>
  ),
  play: async ({ canvasElement }) => {
    const keys = canvasElement.querySelectorAll('[data-slot=kbd]')
    await expect(keys[0]).toHaveTextContent('Command')
    await expect(keys[0].querySelector('svg')).toHaveAttribute(
      'aria-hidden',
      'true',
    )
  },
}

export const InText: Story = {
  render: () => (
    <p className="max-w-sm text-sm">
      Press <Kbd>/</Kbd> to search, or <Kbd>Esc</Kbd> to close the panel.
    </p>
  ),
  play: async ({ canvasElement }) => {
    const p = within(canvasElement).getByText(/to search/)
    await expect(p.querySelectorAll('kbd')).toHaveLength(2)
  },
}
