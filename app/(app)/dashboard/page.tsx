import type { Metadata } from 'next'
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { DashboardStats } from '@/components/dashboard/DashboardStats'
import { dataSource } from '@/lib/dataSource'
import { countUsers } from '@/repository/usersRepository'

export const metadata: Metadata = { title: 'Dashboard' }

export default async function DashboardPage() {
  const [total, active, invited, suspended] = await Promise.all([
    countUsers(dataSource),
    countUsers(dataSource, { status: 'active' }),
    countUsers(dataSource, { status: 'invited' }),
    countUsers(dataSource, { status: 'suspended' }),
  ])

  return (
    <div className="flex h-full flex-col gap-6 overflow-y-auto p-6">
      <DashboardStats total={total} byStatus={{ active, invited, suspended }} />
      <Card>
        <CardHeader>
          <CardTitle>Getting started</CardTitle>
          <CardDescription>
            This dashboard, the Users table, and Settings all live inside the
            shared AppShell. Open the Users page to see the generic DataTable
            wired through the repository and in-memory data source.
          </CardDescription>
        </CardHeader>
      </Card>
    </div>
  )
}
