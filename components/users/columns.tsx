import Link from 'next/link'
import type { DataTableColumnDef } from '@/components/common/DataTable'
import { UserStatusBadge } from '@/components/users/UserStatusBadge'
import { formatDate } from '@/lib/format'
import type { User, UserStatus } from '@/repository/usersRepository'

export const userColumns: DataTableColumnDef<User>[] = [
  {
    accessorKey: 'name',
    header: 'Name',
    cell: ({ getValue, row }) => (
      <Link
        href={`/users/${row.original.id}`}
        className="font-medium underline-offset-4 hover:underline"
      >
        {String(getValue())}
      </Link>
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
    cell: ({ getValue }) => (
      <UserStatusBadge status={getValue() as UserStatus} />
    ),
    meta: { minWidthPx: 130, sortingField: 'status' },
  },
  {
    accessorKey: 'createdAt',
    header: 'Created',
    cell: ({ getValue }) => formatDate(String(getValue())),
    meta: { minWidthPx: 140, sortingField: 'createdAt' },
  },
]
