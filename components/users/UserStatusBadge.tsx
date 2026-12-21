import { Badge } from '@/components/ui/badge'
import type { UserStatus } from '@/repository/usersRepository'

const STATUS: Record<UserStatus, { label: string; className: string }> = {
  active: {
    label: 'Active',
    className: 'border-transparent bg-success text-success-foreground',
  },
  invited: {
    label: 'Invited',
    className: 'border-transparent bg-info text-info-foreground',
  },
  suspended: {
    label: 'Suspended',
    className: 'border-transparent bg-warning text-warning-foreground',
  },
}

export function UserStatusBadge({ status }: { status: UserStatus }) {
  return (
    <Badge className={STATUS[status].className}>{STATUS[status].label}</Badge>
  )
}
