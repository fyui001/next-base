import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { getRouter } from '@storybook/nextjs-vite/navigation.mock'
import { expect, fn, userEvent, waitFor, within } from 'storybook/test'
import AppShell from '@/components/layout/AppShell'
import UserDetailPage from '@/components/page-component/UserDetailPage'
import { Toaster } from '@/components/ui/sonner'
import { userSeed } from '@/repository/usersSeed'

const user = { ...userSeed[0], status: 'active' as const }

const meta = {
  title: 'Pages/UserDetail',
  component: UserDetailPage,
  parameters: {
    layout: 'fullscreen',
    nextjs: { navigation: { pathname: `/users/${user.id}` } },
  },
  args: {
    user,
    onChangeStatus: fn(async () => true),
    onDelete: fn(async () => true),
  },
  render: (args) => (
    <AppShell>
      <UserDetailPage {...args} />
      <Toaster />
    </AppShell>
  ),
} satisfies Meta<typeof UserDetailPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(
      canvas.getByRole('heading', { level: 2, name: user.name }),
    ).toBeInTheDocument()
    await expect(canvas.getByText(user.email)).toBeInTheDocument()
    await expect(
      within(canvas.getByRole('navigation', { name: 'breadcrumb' })).getByRole(
        'link',
        { name: 'Users' },
      ),
    ).toHaveAttribute('href', '/users')
  },
}

export const SuspendOffersUndo: Story = {
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement)
    const page = within(document.body)
    await userEvent.click(canvas.getByRole('button', { name: 'Suspend user' }))
    await expect(page.queryByRole('alertdialog')).toBeNull()
    await waitFor(() =>
      expect(args.onChangeStatus).toHaveBeenCalledWith(user.id, 'suspended'),
    )
    const undo = await page.findByRole('button', { name: 'Undo' })
    await expect(
      page.getByText(`${user.name} was suspended`),
    ).toBeInTheDocument()
    await userEvent.click(undo)
    await waitFor(() =>
      expect(args.onChangeStatus).toHaveBeenLastCalledWith(user.id, 'active'),
    )
    await expect(
      await page.findByText(`${user.name} is active again`),
    ).toBeInTheDocument()
  },
}

export const DeleteAsksFirst: Story = {
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement)
    const page = within(document.body)
    const push = getRouter().push
    push.mockClear()
    await userEvent.click(canvas.getByRole('button', { name: 'Delete user' }))
    const dialog = await page.findByRole('alertdialog')
    await expect(
      within(dialog).getByRole('heading', { name: 'Delete user' }),
    ).toBeInTheDocument()
    await expect(dialog).toHaveTextContent('This cannot be undone.')
    const [cancel, confirm] = within(dialog).getAllByRole('button')
    await expect(cancel).toHaveTextContent('Cancel')
    await expect(confirm).toHaveTextContent('Delete user')
    await expect(cancel.getBoundingClientRect().left).toBeLessThan(
      confirm.getBoundingClientRect().left,
    )
    await userEvent.click(cancel)
    await expect(args.onDelete).not.toHaveBeenCalled()

    await userEvent.click(canvas.getByRole('button', { name: 'Delete user' }))
    await userEvent.click(
      within(await page.findByRole('alertdialog')).getByRole('button', {
        name: 'Delete user',
      }),
    )
    await waitFor(() => expect(args.onDelete).toHaveBeenCalledWith(user.id))
    await waitFor(() => expect(push).toHaveBeenCalledWith('/users'))
    await expect(
      await page.findByText(`${user.name} was deleted`),
    ).toBeInTheDocument()
  },
}

export const Suspended: Story = {
  args: { user: { ...user, status: 'suspended' } },
  play: async ({ canvasElement }) => {
    await expect(
      within(canvasElement).getByRole('button', { name: 'Restore user' }),
    ).toBeInTheDocument()
  },
}
