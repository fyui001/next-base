import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { expect, userEvent, waitFor, within } from 'storybook/test'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from '@/components/ui/hover-card'
import { HoverCardGuide } from './guides/HoverCardGuide'

const meta = {
  title: 'UI/HoverCard',
  component: HoverCard,
  parameters: { layout: 'centered' },
} satisfies Meta<typeof HoverCard>

export default meta
type Story = StoryObj<typeof meta>

export const Guidelines: Story = {
  parameters: { layout: 'fullscreen' },
  render: () => <HoverCardGuide />,
}

function Profile({ side }: { side?: 'top' | 'bottom' | 'left' | 'right' }) {
  return (
    <p className="text-sm">
      Reviewed by{' '}
      <HoverCard>
        <HoverCardTrigger
          href="#"
          className="font-medium underline underline-offset-4"
        >
          Hana Sato
        </HoverCardTrigger>
        <HoverCardContent side={side}>
          <div className="flex gap-3">
            <Avatar>
              <AvatarFallback>HS</AvatarFallback>
            </Avatar>
            <div className="flex flex-col gap-1">
              <p className="font-medium">Hana Sato</p>
              <p className="text-muted-foreground">
                Design lead. Joined in March 2024.
              </p>
            </div>
          </div>
        </HoverCardContent>
      </HoverCard>
    </p>
  )
}

export const Default: Story = {
  render: () => <Profile />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const link = canvas.getByRole('link', { name: 'Hana Sato' })
    await userEvent.tab()
    await expect(link).toHaveFocus()
    const body = within(document.body)
    await waitFor(
      () =>
        expect(
          body.getByText('Design lead. Joined in March 2024.'),
        ).toBeVisible(),
      { timeout: 3000 },
    )
    await userEvent.keyboard('{Escape}')
    await waitFor(() =>
      expect(
        body.queryByText('Design lead. Joined in March 2024.'),
      ).not.toBeInTheDocument(),
    )
    await expect(link).toHaveFocus()
  },
}

export const Top: Story = {
  render: () => <Profile side="top" />,
  play: async ({ canvasElement }) => {
    await userEvent.tab()
    await expect(
      within(canvasElement).getByRole('link', { name: 'Hana Sato' }),
    ).toHaveFocus()
    await waitFor(
      () =>
        expect(
          document.querySelector('[data-slot=hover-card-content]'),
        ).toHaveAttribute('data-side', 'top'),
      { timeout: 3000 },
    )
  },
}
