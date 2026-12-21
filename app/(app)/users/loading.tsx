'use client'

import DataTable from '@/components/common/DataTable'
import { Skeleton } from '@/components/ui/skeleton'
import { userColumns } from '@/components/users/columns'

export default function UsersLoading() {
  return (
    <div className="flex h-full flex-col gap-4 p-6">
      <div className="animate-appear-after-1s">
        <Skeleton className="h-8 w-72 max-w-full" />
      </div>
      <DataTable title="Users" data={[]} columns={userColumns} loading />
    </div>
  )
}
