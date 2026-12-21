import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { ChevronsUpDownIcon } from 'lucide-react'
import { expect, userEvent, waitFor, within } from 'storybook/test'
import { Button } from '@/components/ui/button'
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible'
import { CollapsibleGuide } from './guides/CollapsibleGuide'

const meta = {
  title: 'UI/Collapsible',
  component: Collapsible,
  parameters: { layout: 'centered' },
} satisfies Meta<typeof Collapsible>

export default meta
type Story = StoryObj<typeof meta>

export const Guidelines: Story = {
  parameters: { layout: 'fullscreen' },
  render: () => <CollapsibleGuide />,
}

function Repositories(props: React.ComponentProps<typeof Collapsible>) {
  return (
    <Collapsible className="flex w-72 flex-col gap-2" {...props}>
      <div className="flex items-center justify-between gap-4">
        <span className="text-sm font-medium">3 repositories</span>
        <CollapsibleTrigger
          render={<Button variant="ghost" size="icon-sm" />}
          aria-label="Show all repositories"
        >
          <ChevronsUpDownIcon />
        </CollapsibleTrigger>
      </div>
      <div className="rounded-xl border px-4 py-2 text-sm">next-base</div>
      <CollapsibleContent className="flex flex-col gap-2">
        <div className="rounded-xl border px-4 py-2 text-sm">design-tokens</div>
        <div className="rounded-xl border px-4 py-2 text-sm">docs</div>
      </CollapsibleContent>
    </Collapsible>
  )
}

export const Default: Story = {
  render: () => <Repositories />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const trigger = canvas.getByRole('button', {
      name: 'Show all repositories',
    })
    await expect(trigger).toHaveAttribute('aria-expanded', 'false')
    await expect(canvas.queryByText('design-tokens')).toBeNull()

    await userEvent.tab()
    await expect(trigger).toHaveFocus()
    await userEvent.keyboard('{Enter}')
    await expect(trigger).toHaveAttribute('aria-expanded', 'true')
    await waitFor(() => expect(canvas.getByText('design-tokens')).toBeVisible())
    await expect(trigger).toHaveAttribute(
      'aria-controls',
      canvasElement.querySelector('[data-slot=collapsible-content]')!.id,
    )

    await userEvent.keyboard(' ')
    await expect(trigger).toHaveAttribute('aria-expanded', 'false')
    await waitFor(() => expect(canvas.queryByText('design-tokens')).toBeNull())
  },
}

export const DefaultOpen: Story = {
  render: () => <Repositories defaultOpen />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(
      canvas.getByRole('button', { name: 'Show all repositories' }),
    ).toHaveAttribute('aria-expanded', 'true')
    await expect(canvas.getByText('docs')).toBeVisible()
  },
}

export const WithTextTrigger: Story = {
  render: () => (
    <Collapsible className="flex w-80 flex-col items-start gap-2">
      <p className="text-sm">
        The export includes every invoice from the selected period.
      </p>
      <CollapsibleContent className="text-sm text-muted-foreground">
        Drafts and cancelled invoices are left out. Amounts are in the currency
        of each invoice.
      </CollapsibleContent>
      <CollapsibleTrigger render={<Button variant="link" className="px-0" />}>
        More about the export
      </CollapsibleTrigger>
    </Collapsible>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const trigger = canvas.getByRole('button', {
      name: 'More about the export',
    })
    await userEvent.tab()
    await expect(trigger).toHaveFocus()
    await userEvent.keyboard(' ')
    await waitFor(() =>
      expect(canvas.getByText(/Drafts and cancelled/)).toBeVisible(),
    )
  },
}

export const Disabled: Story = {
  render: () => <Repositories disabled />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const trigger = canvas.getByRole('button', {
      name: 'Show all repositories',
    })
    await expect(trigger).toBeDisabled()
  },
}
