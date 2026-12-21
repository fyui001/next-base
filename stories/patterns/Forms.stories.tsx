import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { FormsGuide } from './FormsGuide'

const meta = {
  title: 'Patterns/Forms',
  parameters: { layout: 'fullscreen' },
} satisfies Meta

export default meta
type Story = StoryObj

export const Guidelines: Story = {
  render: () => <FormsGuide />,
}
