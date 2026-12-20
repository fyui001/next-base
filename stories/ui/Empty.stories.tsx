import type { Meta, StoryObj } from '@storybook/nextjs'
import { FolderOpenIcon, SearchXIcon } from 'lucide-react'
import { expect, userEvent, within } from 'storybook/test'
import { Button } from '@/components/ui/button'
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from '@/components/ui/empty'
import { EmptyGuide } from './guides/EmptyGuide'

const meta = {
  title: 'UI/Empty',
  component: Empty,
  parameters: { layout: 'padded' },
} satisfies Meta<typeof Empty>

export default meta
type Story = StoryObj<typeof meta>

export const Guidelines: Story = {
  parameters: { layout: 'fullscreen' },
  render: () => <EmptyGuide />,
}

export const Default: Story = {
  render: () => (
    <Empty className="border">
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <FolderOpenIcon />
        </EmptyMedia>
        <EmptyTitle role="heading" aria-level={2}>
          No projects yet
        </EmptyTitle>
        <EmptyDescription>
          Create a project to start tracking work.
        </EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button>Create project</Button>
      </EmptyContent>
    </Empty>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(
      canvas.getByRole('heading', { name: 'No projects yet', level: 2 }),
    ).toBeVisible()
    await userEvent.tab()
    await expect(
      canvas.getByRole('button', { name: 'Create project' }),
    ).toHaveFocus()
  },
}

export const NoResults: Story = {
  render: () => (
    <Empty className="border">
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <SearchXIcon />
        </EmptyMedia>
        <EmptyTitle role="heading" aria-level={2}>
          No results for “invoice 2024”
        </EmptyTitle>
        <EmptyDescription>
          Check the spelling, or remove a filter.
        </EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button variant="outline">Clear filters</Button>
      </EmptyContent>
    </Empty>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(
      canvas.getByRole('heading', { name: /No results/ }),
    ).toBeVisible()
    await expect(
      canvas.getByRole('button', { name: 'Clear filters' }),
    ).toBeVisible()
  },
}

export const TextOnly: Story = {
  render: () => (
    <Empty>
      <EmptyHeader>
        <EmptyTitle>Nothing here</EmptyTitle>
        <EmptyDescription>Items you archive appear here.</EmptyDescription>
      </EmptyHeader>
    </Empty>
  ),
  play: async ({ canvasElement }) => {
    await expect(canvasElement).toHaveTextContent(
      'Items you archive appear here.',
    )
  },
}

export const LongText: Story = {
  render: () => (
    <Empty className="border">
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <FolderOpenIcon />
        </EmptyMedia>
        <EmptyTitle role="heading" aria-level={2}>
          There are no shared documents in this workspace for the team you
          selected
        </EmptyTitle>
        <EmptyDescription>
          Documents appear here when a member of the team shares them with the
          whole workspace. <a href="#help">Read how sharing works</a>.
        </EmptyDescription>
      </EmptyHeader>
    </Empty>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(
      canvas.getByRole('link', { name: 'Read how sharing works' }),
    ).toBeVisible()
  },
}
