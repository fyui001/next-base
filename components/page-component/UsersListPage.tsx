'use client'

import { useEffect, useRef } from 'react'
import { Search } from 'lucide-react'
import DataTable from '@/components/common/DataTable'
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from '@/components/ui/input-group'
import { userColumns } from '@/components/users/columns'
import { useListUrlState } from '@/hooks/useListUrlState'
import type { Page } from '@/lib/data-source'
import { USER_LIST, type User } from '@/repository/usersRepository'

const SEARCH_DELAY_MS = 300

export default function UsersListPage({ data }: { data: Page<User> }) {
  const list = useListUrlState(USER_LIST)
  const searchTimer = useRef<ReturnType<typeof setTimeout>>(undefined)

  useEffect(() => () => clearTimeout(searchTimer.current), [])

  function onSearch(value: string) {
    clearTimeout(searchTimer.current)
    searchTimer.current = setTimeout(
      () => list.onFiltersChange({ name: value }),
      SEARCH_DELAY_MS,
    )
  }

  return (
    <div className="flex h-full flex-col gap-4 p-6">
      <InputGroup className="w-72 max-w-full">
        <InputGroupAddon>
          <Search />
        </InputGroupAddon>
        <InputGroupInput
          type="search"
          placeholder="Search by name…"
          defaultValue={list.filters.name ?? ''}
          onChange={(e) => onSearch(e.target.value)}
          aria-label="Search users by name"
        />
      </InputGroup>

      <DataTable
        title="Users"
        data={data.items}
        columns={userColumns}
        trackBy="id"
        loading={list.pending}
        sortState={list.sort}
        onSortChange={list.onSortChange}
        pagination={{
          currentPage: data.page,
          lastPage: data.lastPage,
          perPage: data.perPage,
          total: data.total,
        }}
        onPageChange={list.onPageChange}
        onPageSizeChange={list.onPerPageChange}
        columnPicker
        storageKey="users"
        labels={{ empty: 'No users match your search.' }}
      />
    </div>
  )
}
