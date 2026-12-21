import type { Metadata } from 'next'
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { dataSource } from '@/lib/dataSource'
import { formatNumber } from '@/lib/format'
import { cn } from '@/lib/utils'
import { countUsers } from '@/repository/usersRepository'

export const metadata: Metadata = { title: 'Dashboard' }

export default async function DashboardPage() {
  const [total, active, invited, suspended] = await Promise.all([
    countUsers(dataSource),
    countUsers(dataSource, { status: 'active' }),
    countUsers(dataSource, { status: 'invited' }),
    countUsers(dataSource, { status: 'suspended' }),
  ])

  const stats = [
    { label: 'Total users', value: total },
    { label: 'Active', value: active, accent: 'text-success' },
    { label: 'Invited', value: invited, accent: 'text-info' },
    { label: 'Suspended', value: suspended, accent: 'text-warning' },
  ]

  return (
    <div className="flex h-full flex-col gap-6 overflow-y-auto p-6">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.label}>
            <CardHeader>
              <CardDescription>{stat.label}</CardDescription>
              <CardTitle className={cn('text-3xl', stat.accent)}>
                {formatNumber(stat.value)}
              </CardTitle>
            </CardHeader>
          </Card>
        ))}
      </div>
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
