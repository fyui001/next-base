import type { Meta, StoryObj } from '@storybook/nextjs'
import { expect, userEvent, waitFor, within } from 'storybook/test'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { TabsGuide } from './guides/TabsGuide'

const meta = {
  title: 'UI/Tabs',
  component: Tabs,
  parameters: { layout: 'centered' },
} satisfies Meta<typeof Tabs>

export default meta
type Story = StoryObj<typeof meta>

export const Guidelines: Story = {
  parameters: { layout: 'fullscreen' },
  render: () => <TabsGuide />,
}

export const Default: Story = {
  render: () => (
    <Tabs defaultValue="account" className="w-80">
      <TabsList>
        <TabsTrigger value="account">Account</TabsTrigger>
        <TabsTrigger value="password">Password</TabsTrigger>
      </TabsList>
      <TabsContent value="account" className="text-sm text-muted-foreground">
        Make changes to your account here.
      </TabsContent>
      <TabsContent value="password" className="text-sm text-muted-foreground">
        Change your password here.
      </TabsContent>
    </Tabs>
  ),
  // Verifies tab roles, the initially-selected tab, and selection switching.
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const account = canvas.getByRole('tab', { name: 'Account' })
    const password = canvas.getByRole('tab', { name: 'Password' })

    await expect(account).toHaveAttribute('aria-selected', 'true')
    await expect(password).toHaveAttribute('aria-selected', 'false')
    await expect(canvas.getByRole('tabpanel')).toHaveTextContent(
      'Make changes to your account here.',
    )

    await userEvent.click(password)
    await expect(password).toHaveAttribute('aria-selected', 'true')
    await waitFor(() =>
      expect(canvas.getByRole('tabpanel')).toHaveTextContent(
        'Change your password here.',
      ),
    )
  },
}

export const Vertical: Story = {
  render: () => (
    <Tabs defaultValue="account" orientation="vertical" className="w-96">
      <TabsList>
        <TabsTrigger value="account">Account</TabsTrigger>
        <TabsTrigger value="password">Password</TabsTrigger>
      </TabsList>
      <TabsContent value="account" className="text-sm text-muted-foreground">
        Make changes to your account here.
      </TabsContent>
      <TabsContent value="password" className="text-sm text-muted-foreground">
        Change your password here.
      </TabsContent>
    </Tabs>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByRole('tablist')).toHaveAttribute(
      'aria-orientation',
      'vertical',
    )
    const account = canvas.getByRole('tab', { name: 'Account' })
    account.focus()
    await userEvent.keyboard('{ArrowDown}')
    await waitFor(() =>
      expect(canvas.getByRole('tab', { name: 'Password' })).toHaveFocus(),
    )
  },
}

export const PanelShowsFocus: Story = {
  ...Default,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    canvas.getByRole('tab', { name: 'Account' }).focus()
    await userEvent.tab()
    const panel = canvas.getByRole('tabpanel')
    await expect(panel).toHaveFocus()
    await waitFor(() =>
      expect(getComputedStyle(panel).boxShadow).not.toBe('none'),
    )
  },
}
