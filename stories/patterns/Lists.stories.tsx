import type { Meta, StoryObj } from '@storybook/nextjs'
import { ListsGuide } from './ListsGuide'

const meta = {
  title: 'Patterns/Lists',
  parameters: { layout: 'fullscreen' },
} satisfies Meta

export default meta
type Story = StoryObj

export const Guidelines: Story = {
  render: () => <ListsGuide />,
}
