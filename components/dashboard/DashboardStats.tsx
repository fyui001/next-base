import type { ReactNode } from 'react'
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { UserStatusBadge } from '@/components/users/UserStatusBadge'
import { formatNumber } from '@/lib/format'
import type { UserStatus } from '@/repository/usersRepository'

const STATUSES: UserStatus[] = ['active', 'invited', 'suspended']

function Stat({ label, value }: { label: ReactNode; value: number }) {
  return (
    <Card>
      <CardHeader>
        <CardDescription>{label}</CardDescription>
        <CardTitle className="text-3xl">{formatNumber(value)}</CardTitle>
      </CardHeader>
    </Card>
  )
}

export function DashboardStats({
  total,
  byStatus,
}: {
  total: number
  byStatus: Record<UserStatus, number>
}) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <Stat label="Total users" value={total} />
      {STATUSES.map((status) => (
        <Stat
          key={status}
          label={<UserStatusBadge status={status} />}
          value={byStatus[status]}
        />
      ))}
    </div>
  )
}
