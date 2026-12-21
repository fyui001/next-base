import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { expect, userEvent, waitFor, within } from 'storybook/test'
import { Button } from '@/components/ui/button'
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from '@/components/ui/drawer'
import { DrawerGuide } from './guides/DrawerGuide'

const meta = {
  title: 'UI/Drawer',
  component: Drawer,
  parameters: { layout: 'centered' },
} satisfies Meta<typeof Drawer>

export default meta
type Story = StoryObj<typeof meta>

export const Guidelines: Story = {
  parameters: { layout: 'fullscreen' },
  render: () => <DrawerGuide />,
}

type Direction = 'down' | 'up' | 'left' | 'right'

function GoalDrawer({
  direction = 'down',
  showSwipeHandle = false,
  lines = 0,
}: {
  direction?: Direction
  showSwipeHandle?: boolean
  lines?: number
}) {
  return (
    <Drawer swipeDirection={direction} showSwipeHandle={showSwipeHandle}>
      <DrawerTrigger render={<Button variant="outline">Set goal</Button>} />
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>Daily goal</DrawerTitle>
          <DrawerDescription>
            Set how many steps to walk a day.
          </DrawerDescription>
        </DrawerHeader>
        <div
          role="region"
          aria-label="Steps by day"
          tabIndex={0}
          className="flex min-h-0 flex-1 flex-col gap-2 overflow-y-auto p-4 text-sm outline-none focus-visible:ring-3 focus-visible:ring-ring/30 focus-visible:ring-inset"
        >
          <p className="text-center text-4xl font-medium tabular-nums">8,000</p>
          {Array.from({ length: lines }, (_, index) => (
            <p key={index}>Day {index + 1}: 7,500 steps</p>
          ))}
        </div>
        <DrawerFooter>
          <Button>Save</Button>
          <DrawerClose render={<Button variant="outline">Cancel</Button>} />
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  )
}

async function openAndClose(canvasElement: HTMLElement) {
  const canvas = within(canvasElement)
  const trigger = canvas.getByRole('button', { name: 'Set goal' })
  await userEvent.tab()
  await expect(trigger).toHaveFocus()
  await userEvent.keyboard('{Enter}')
  const body = within(document.body)
  const drawer = await body.findByRole('dialog', { name: 'Daily goal' })
  await waitFor(() => expect(drawer).toBeVisible())
  await expect(drawer).toHaveAccessibleDescription(
    'Set how many steps to walk a day.',
  )
  await waitFor(() =>
    expect(drawer).toContainElement(document.activeElement as HTMLElement),
  )
  await userEvent.keyboard('{Escape}')
  await waitFor(() =>
    expect(
      body.queryByRole('dialog', { name: 'Daily goal' }),
    ).not.toBeInTheDocument(),
  )
  await waitFor(() => expect(trigger).toHaveFocus())
}

export const Bottom: Story = {
  render: () => <GoalDrawer />,
  play: async ({ canvasElement }) => openAndClose(canvasElement),
}

export const Right: Story = {
  render: () => <GoalDrawer direction="right" />,
  play: async ({ canvasElement }) => {
    await openAndClose(canvasElement)
  },
}

export const Left: Story = {
  render: () => <GoalDrawer direction="left" />,
  play: async ({ canvasElement }) => {
    await userEvent.click(
      within(canvasElement).getByRole('button', { name: 'Set goal' }),
    )
    const drawer = await within(document.body).findByRole('dialog')
    await waitFor(() =>
      expect(
        drawer.closest('[data-slot=drawer-popup]') ?? drawer,
      ).toHaveAttribute('data-swipe-direction', 'left'),
    )
  },
}

export const WithSwipeHandle: Story = {
  render: () => <GoalDrawer showSwipeHandle />,
  play: async ({ canvasElement }) => {
    await userEvent.click(
      within(canvasElement).getByRole('button', { name: 'Set goal' }),
    )
    await waitFor(() =>
      expect(
        document.querySelector('[data-slot=drawer-swipe-handle]'),
      ).toHaveAttribute('aria-hidden', 'true'),
    )
  },
}

export const CloseButton: Story = {
  render: () => <GoalDrawer />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const trigger = canvas.getByRole('button', { name: 'Set goal' })
    trigger.focus()
    await userEvent.keyboard(' ')
    const body = within(document.body)
    const drawer = await body.findByRole('dialog', { name: 'Daily goal' })
    await waitFor(() => expect(drawer).toBeVisible())
    within(drawer).getByRole('button', { name: 'Cancel' }).focus()
    await userEvent.keyboard('{Enter}')
    await waitFor(() =>
      expect(body.queryByRole('dialog')).not.toBeInTheDocument(),
    )
    await waitFor(() => expect(trigger).toHaveFocus())
  },
}

export const LongContent: Story = {
  render: () => <GoalDrawer lines={40} />,
  play: async ({ canvasElement }) => {
    await userEvent.click(
      within(canvasElement).getByRole('button', { name: 'Set goal' }),
    )
    const drawer = await within(document.body).findByRole('dialog')
    await waitFor(() => expect(drawer).toBeVisible())
    await expect(
      within(drawer).getByRole('button', { name: 'Save' }),
    ).toBeVisible()
  },
}
