import { Badge } from '@/components/ui/badge'
import type { UserStatus } from '@/repository/usersRepository'

const STATUS_STYLES: Record<UserStatus, string> = {
  active: 'border-transparent bg-success text-success-foreground',
  invited: 'border-transparent bg-info text-info-foreground',
  suspended: 'border-transparent bg-warning text-warning-foreground',
}

export function UserStatusBadge({ status }: { status: UserStatus }) {
  return <Badge className={STATUS_STYLES[status]}>{status}</Badge>
}
