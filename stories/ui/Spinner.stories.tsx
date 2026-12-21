import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { expect, within } from 'storybook/test'
import { Button } from '@/components/ui/button'
import { Spinner } from '@/components/ui/spinner'
import { SpinnerGuide } from './guides/SpinnerGuide'

const meta = {
  title: 'UI/Spinner',
  component: Spinner,
  parameters: { layout: 'centered' },
} satisfies Meta<typeof Spinner>

export default meta
type Story = StoryObj<typeof meta>

export const Guidelines: Story = {
  parameters: { layout: 'fullscreen' },
  render: () => <SpinnerGuide />,
}

export const Default: Story = {
  render: () => <Spinner />,
  play: async ({ canvasElement }) => {
    await expect(
      within(canvasElement).getByRole('status', { name: 'Loading' }),
    ).toBeVisible()
  },
}

export const Sizes: Story = {
  render: () => (
    <div className="flex items-center gap-4">
      <Spinner className="size-3" aria-label="Loading small" />
      <Spinner aria-label="Loading default" />
      <Spinner className="size-6" aria-label="Loading large" />
      <Spinner className="size-8" aria-label="Loading extra large" />
    </div>
  ),
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getAllByRole('status')).toHaveLength(4)
  },
}

export const CustomLabel: Story = {
  render: () => <Spinner aria-label="読み込み中" />,
  play: async ({ canvasElement }) => {
    await expect(
      within(canvasElement).getByRole('status', { name: '読み込み中' }),
    ).toBeVisible()
  },
}

export const InButton: Story = {
  render: () => (
    <Button disabled>
      <Spinner data-icon="inline-start" aria-hidden role={undefined} />
      Saving…
    </Button>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByRole('button', { name: 'Saving…' })).toBeDisabled()
    await expect(canvas.queryByRole('status')).toBeNull()
  },
}

export const WithText: Story = {
  render: () => (
    <div className="flex items-center gap-2 text-sm text-muted-foreground">
      <Spinner aria-hidden role={undefined} />
      <span role="status">Loading members…</span>
    </div>
  ),
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByRole('status')).toHaveTextContent(
      'Loading members…',
    )
  },
}
