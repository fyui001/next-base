import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { StatesGuide } from './StatesGuide'

const meta = {
  title: 'Patterns/States',
  parameters: { layout: 'fullscreen' },
} satisfies Meta

export default meta
type Story = StoryObj

export const Guidelines: Story = {
  render: () => <StatesGuide />,
}
