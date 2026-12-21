'use client'

import { useEffect, useRef } from 'react'
import { Search, SearchX } from 'lucide-react'
import DataTable from '@/components/common/DataTable'
import { Button } from '@/components/ui/button'
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from '@/components/ui/empty'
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
  const searchInput = useRef<HTMLInputElement>(null)

  useEffect(() => () => clearTimeout(searchTimer.current), [])

  function onSearch(value: string) {
    clearTimeout(searchTimer.current)
    searchTimer.current = setTimeout(
      () => list.onFiltersChange({ name: value }),
      SEARCH_DELAY_MS,
    )
  }

  function clearSearch() {
    clearTimeout(searchTimer.current)
    if (searchInput.current) searchInput.current.value = ''
    searchInput.current?.focus()
    list.onFiltersChange({ name: null })
  }

  return (
    <div className="flex h-full flex-col gap-4 p-6">
      <DataTable
        title="Users"
        toolbar={
          <InputGroup className="w-full max-w-sm">
            <InputGroupAddon>
              <Search />
            </InputGroupAddon>
            <InputGroupInput
              ref={searchInput}
              type="search"
              placeholder="Search by name…"
              defaultValue={list.filters.name ?? ''}
              onChange={(e) => onSearch(e.target.value)}
              aria-label="Search users by name"
            />
          </InputGroup>
        }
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
        empty={
          list.filters.name ? (
            <Empty>
              <EmptyHeader>
                <EmptyMedia variant="icon">
                  <SearchX />
                </EmptyMedia>
                <EmptyTitle>No users found</EmptyTitle>
                <EmptyDescription>
                  No user’s name contains “{list.filters.name}”. Check the
                  spelling or search for a different name.
                </EmptyDescription>
              </EmptyHeader>
              <EmptyContent>
                <Button variant="outline" onClick={clearSearch}>
                  Clear search
                </Button>
              </EmptyContent>
            </Empty>
          ) : undefined
        }
      />
    </div>
  )
}
