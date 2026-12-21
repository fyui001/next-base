import type { Meta, StoryObj } from '@storybook/nextjs'
import { getRouter } from '@storybook/nextjs/navigation.mock'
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
