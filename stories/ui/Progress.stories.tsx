import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { expect, within } from 'storybook/test'
import {
  Progress,
  ProgressLabel,
  ProgressValue,
} from '@/components/ui/progress'
import { ProgressGuide } from './guides/ProgressGuide'

const meta = {
  title: 'UI/Progress',
  component: Progress,
  parameters: { layout: 'centered' },
} satisfies Meta<typeof Progress>

export default meta
type Story = StoryObj<typeof meta>

export const Guidelines: Story = {
  parameters: { layout: 'fullscreen' },
  args: { value: 0 },
  render: () => <ProgressGuide />,
}

export const Default: Story = {
  args: { value: 40 },
  render: (args) => (
    <Progress {...args} className="w-72">
      <ProgressLabel>Uploading report.pdf</ProgressLabel>
      <ProgressValue />
    </Progress>
  ),
  play: async ({ canvasElement }) => {
    const bar = within(canvasElement).getByRole('progressbar', {
      name: 'Uploading report.pdf',
    })
    await expect(bar).toHaveAttribute('aria-valuenow', '40')
    await expect(
      canvasElement.querySelector('[data-slot=progress-value]'),
    ).toHaveTextContent('40%')
  },
}

export const Empty: Story = {
  args: { value: 0 },
  render: (args) => (
    <Progress {...args} className="w-72">
      <ProgressLabel>Waiting to start</ProgressLabel>
      <ProgressValue />
    </Progress>
  ),
  play: async ({ canvasElement }) => {
    await expect(
      within(canvasElement).getByRole('progressbar', {
        name: 'Waiting to start',
      }),
    ).toHaveAttribute('aria-valuenow', '0')
  },
}

export const Complete: Story = {
  args: { value: 100 },
  render: (args) => (
    <Progress {...args} className="w-72">
      <ProgressLabel>Upload complete</ProgressLabel>
      <ProgressValue />
    </Progress>
  ),
  play: async ({ canvasElement }) => {
    const bar = within(canvasElement).getByRole('progressbar', {
      name: 'Upload complete',
    })
    await expect(bar).toHaveAttribute('aria-valuenow', '100')
    await expect(bar).toHaveAttribute('data-complete')
  },
}

export const Steps: Story = {
  args: { value: 3, max: 5 },
  render: (args) => (
    <Progress
      {...args}
      format={{ style: 'decimal' }}
      getAriaValueText={(_, value) => `Step ${value} of 5`}
      className="w-72"
    >
      <ProgressLabel>Setup</ProgressLabel>
      <ProgressValue>{(_, value) => `${value} / 5`}</ProgressValue>
    </Progress>
  ),
  play: async ({ canvasElement }) => {
    const bar = within(canvasElement).getByRole('progressbar', {
      name: 'Setup',
    })
    await expect(bar).toHaveAttribute('aria-valuemax', '5')
    await expect(bar).toHaveAttribute('aria-valuetext', 'Step 3 of 5')
    await expect(
      canvasElement.querySelector('[data-slot=progress-value]'),
    ).toHaveTextContent('3 / 5')
  },
}

export const WithoutVisibleLabel: Story = {
  args: { value: 70 },
  render: (args) => (
    <Progress {...args} aria-label="Storage used" className="w-72" />
  ),
  play: async ({ canvasElement }) => {
    await expect(
      within(canvasElement).getByRole('progressbar', { name: 'Storage used' }),
    ).toHaveAttribute('aria-valuenow', '70')
  },
}

export const LongLabel: Story = {
  args: { value: 55 },
  render: (args) => (
    <Progress {...args} className="w-72">
      <ProgressLabel>
        Importing customers from the spreadsheet shared by the sales team
      </ProgressLabel>
      <ProgressValue />
    </Progress>
  ),
  play: async ({ canvasElement }) => {
    await expect(
      within(canvasElement).getByRole('progressbar', { name: /Importing/ }),
    ).toHaveAttribute('aria-valuenow', '55')
  },
}

export const Indeterminate: Story = {
  args: { value: null },
  render: (args) => (
    <Progress {...args} className="w-72">
      <ProgressLabel>Preparing</ProgressLabel>
    </Progress>
  ),
  play: async ({ canvasElement }) => {
    const bar = within(canvasElement).getByRole('progressbar', {
      name: 'Preparing',
    })
    await expect(bar).toHaveAttribute('data-indeterminate')
    await expect(bar).not.toHaveAttribute('aria-valuenow')
    const indicator = canvasElement.querySelector(
      '[data-slot=progress-indicator]',
    )!
    await expect(indicator.getBoundingClientRect().width).toBe(0)
  },
}
