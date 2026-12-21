import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { getRouter } from '@storybook/nextjs-vite/navigation.mock'
import { expect, userEvent, waitFor, within } from 'storybook/test'
import AppShell from '@/components/layout/AppShell'
import UsersListPage from '@/components/page-component/UsersListPage'
import { userSeed } from '@/repository/usersSeed'
import type { Page } from '@/lib/data-source'
import type { User } from '@/repository/usersRepository'

const data: Page<User> = {
  items: userSeed.slice(0, 20),
  total: userSeed.length,
  page: 1,
  perPage: 20,
  lastPage: Math.ceil(userSeed.length / 20),
}

const meta = {
  title: 'Pages/Users',
  component: UsersListPage,
  parameters: {
    layout: 'fullscreen',
    nextjs: { navigation: { pathname: '/users' } },
  },
  args: { data },
} satisfies Meta<typeof UsersListPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <AppShell>
      <UsersListPage data={data} />
    </AppShell>
  ),
}

export const SearchKeepsASortMadeWhileWaiting: Story = {
  render: () => (
    <AppShell>
      <UsersListPage data={data} />
    </AppShell>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const replace = getRouter().replace
    await userEvent.type(
      canvas.getByRole('searchbox', { name: /search users by name/i }),
      'a',
    )
    await userEvent.click(canvas.getByRole('button', { name: 'Role' }))
    await waitFor(() =>
      expect(replace).toHaveBeenLastCalledWith(
        expect.stringContaining('name=a'),
        expect.anything(),
      ),
    )
    expect(replace).toHaveBeenLastCalledWith(
      expect.stringContaining('sort=role'),
      expect.anything(),
    )
  },
}

export const NoResults: Story = {
  parameters: {
    nextjs: { navigation: { pathname: '/users', query: { name: 'zz' } } },
  },
  render: () => (
    <AppShell>
      <UsersListPage
        data={{ items: [], total: 0, page: 1, perPage: 20, lastPage: 1 }}
      />
    </AppShell>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(
      canvas.getByRole('heading', { name: 'No users found' }),
    ).toBeInTheDocument()
    await expect(
      canvas.getByText(/No user’s name contains “zz”/),
    ).toBeInTheDocument()
    const replace = getRouter().replace
    replace.mockClear()
    await userEvent.click(canvas.getByRole('button', { name: 'Clear search' }))
    const search = canvas.getByRole('searchbox', {
      name: 'Search users by name',
    })
    await expect(search).toHaveValue('')
    await expect(search).toHaveFocus()
    await waitFor(() =>
      expect(replace).toHaveBeenCalledWith('/users', { scroll: false }),
    )
  },
}
