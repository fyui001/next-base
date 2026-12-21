import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { DashboardStats } from '@/components/dashboard/DashboardStats'
import AppShell from '@/components/layout/AppShell'
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'

const meta = {
  title: 'Pages/Dashboard',
  parameters: {
    layout: 'fullscreen',
    nextjs: { navigation: { pathname: '/dashboard' } },
  },
} satisfies Meta

export default meta
type Story = StoryObj

export const Default: Story = {
  render: () => (
    <AppShell>
      <div className="flex h-full flex-col gap-6 overflow-y-auto p-6">
        <DashboardStats
          total={42}
          byStatus={{ active: 14, invited: 14, suspended: 14 }}
        />
        <Card>
          <CardHeader>
            <CardTitle>Getting started</CardTitle>
            <CardDescription>
              The Dashboard, Users table, and Settings all live inside the
              shared AppShell.
            </CardDescription>
          </CardHeader>
        </Card>
      </div>
    </AppShell>
  ),
}
