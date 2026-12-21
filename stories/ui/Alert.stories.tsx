import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { CircleAlertIcon, InfoIcon } from 'lucide-react'
import { expect, within } from 'storybook/test'
import {
  Alert,
  AlertAction,
  AlertDescription,
  AlertTitle,
} from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import { AlertGuide } from './guides/AlertGuide'

const meta = {
  title: 'UI/Alert',
  component: Alert,
  parameters: { layout: 'padded' },
} satisfies Meta<typeof Alert>

export default meta
type Story = StoryObj<typeof meta>

export const Guidelines: Story = {
  parameters: { layout: 'fullscreen' },
  render: () => <AlertGuide />,
}

export const Default: Story = {
  render: () => (
    <Alert className="max-w-lg">
      <InfoIcon />
      <AlertTitle>Maintenance on Sunday</AlertTitle>
      <AlertDescription>
        The service stops from 2am to 4am. Saved work is kept.
      </AlertDescription>
    </Alert>
  ),
  play: async ({ canvasElement }) => {
    const alert = within(canvasElement).getByRole('alert')
    await expect(alert).toHaveTextContent('Maintenance on Sunday')
    await expect(alert).toHaveTextContent('Saved work is kept.')
  },
}

export const Destructive: Story = {
  render: () => (
    <Alert variant="destructive" className="max-w-lg">
      <CircleAlertIcon />
      <AlertTitle>The payment failed</AlertTitle>
      <AlertDescription>
        The card was declined. Check the card details and try again.
      </AlertDescription>
    </Alert>
  ),
  play: async ({ canvasElement }) => {
    const alert = within(canvasElement).getByRole('alert')
    await expect(alert).toHaveTextContent('The payment failed')
  },
}

export const TitleOnly: Story = {
  render: () => (
    <Alert className="max-w-lg">
      <InfoIcon />
      <AlertTitle>Your changes are saved.</AlertTitle>
    </Alert>
  ),
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByRole('alert')).toHaveTextContent(
      'Your changes are saved.',
    )
  },
}

export const WithAction: Story = {
  render: () => (
    <Alert className="max-w-lg">
      <InfoIcon />
      <AlertTitle>A new version is available</AlertTitle>
      <AlertDescription>Reload to use it.</AlertDescription>
      <AlertAction>
        <Button size="sm" variant="outline">
          Reload
        </Button>
      </AlertAction>
    </Alert>
  ),
  play: async ({ canvasElement }) => {
    const alert = within(canvasElement).getByRole('alert')
    await expect(
      within(alert).getByRole('button', { name: 'Reload' }),
    ).toBeVisible()
  },
}

export const Status: Story = {
  render: () => (
    <Alert role="status" className="max-w-lg">
      <InfoIcon />
      <AlertTitle>3 files were imported</AlertTitle>
    </Alert>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByRole('status')).toHaveTextContent(
      '3 files were imported',
    )
    await expect(canvas.queryByRole('alert')).toBeNull()
  },
}

export const LongText: Story = {
  render: () => (
    <Alert className="max-w-lg">
      <InfoIcon />
      <AlertTitle>
        Some invoices could not be sent because the address of the customer is
        missing
      </AlertTitle>
      <AlertDescription>
        <p>
          Open each customer and fill in the billing address. The invoices stay
          in the drafts until then, and nothing is charged.
        </p>
        <p>The list of customers is in Settings, under Billing.</p>
      </AlertDescription>
    </Alert>
  ),
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByRole('alert')).toBeVisible()
  },
}
