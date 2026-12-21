import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { ActionsGuide } from './ActionsGuide'

const meta = {
  title: 'Patterns/Actions',
  parameters: { layout: 'fullscreen' },
} satisfies Meta

export default meta
type Story = StoryObj

export const Guidelines: Story = {
  render: () => <ActionsGuide />,
}
