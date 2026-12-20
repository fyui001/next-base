import { Badge } from '@/components/ui/badge'
import type { DataTableColumnDef } from '@/components/common/DataTable'
import type { User, UserStatus } from '@/repository/usersRepository'

const STATUS_STYLES: Record<UserStatus, string> = {
  active: 'border-transparent bg-success text-success-foreground',
  invited: 'border-transparent bg-info text-info-foreground',
  suspended: 'border-transparent bg-warning text-warning-foreground',
}

export const userColumns: DataTableColumnDef<User>[] = [
  {
    accessorKey: 'name',
    header: 'Name',
    cell: ({ getValue }) => (
      <span className="font-medium">{String(getValue())}</span>
    ),
    meta: {
      sticky: 'left',
      minWidthPx: 180,
      sortingField: 'name',
      hideable: false,
    },
  },
  {
    accessorKey: 'email',
    header: 'Email',
    meta: { minWidthPx: 260, truncate: true },
  },
  {
    accessorKey: 'role',
    header: 'Role',
    meta: { minWidthPx: 120, sortingField: 'role' },
  },
  {
    accessorKey: 'status',
    header: 'Status',
    cell: ({ getValue }) => {
      const status = getValue() as UserStatus
      return <Badge className={STATUS_STYLES[status]}>{status}</Badge>
    },
    meta: { minWidthPx: 130, sortingField: 'status' },
  },
  {
    accessorKey: 'createdAt',
    header: 'Created',
    meta: { minWidthPx: 140, sortingField: 'createdAt' },
  },
]
