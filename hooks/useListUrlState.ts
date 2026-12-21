'use client'

import { useEffect, useMemo, useRef, useTransition } from 'react'
import { usePathname, useRouter, useSearchParams } from 'next/navigation'
import {
  PER_PAGE_COOKIE,
  readListParams,
  type ListConfig,
} from '@/lib/listQuery'
import { writeCookie } from '@/lib/cookie'
import type { SortDirection } from '@/types/dataTable'

export function useListUrlState(config: ListConfig) {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const [pending, startTransition] = useTransition()
  const queued = useRef([searchParams.toString()])
  const { page, sort, filters } = useMemo(
    () => readListParams(searchParams, config),
    [searchParams, config],
  )

  useEffect(() => {
    const landed = searchParams.toString()
    const index = queued.current.indexOf(landed)
    queued.current = index === -1 ? [landed] : queued.current.slice(index)
  }, [searchParams])

  function navigate(mutate: (params: URLSearchParams) => void, push: boolean) {
    const current = queued.current.at(-1)
    const params = new URLSearchParams(current)
    mutate(params)
    const query = params.toString()
    const href = query ? `${pathname}?${query}` : pathname
    queued.current = [...queued.current, query]
    startTransition(() => {
      if (query === current) router.refresh()
      else if (push) router.push(href, { scroll: false })
      else router.replace(href, { scroll: false })
    })
  }

  function onPageChange(next: number) {
    navigate((params) => {
      if (next > 1) params.set('page', String(next))
      else params.delete('page')
    }, true)
  }

  function onSortChange(sortKey: string, sortDirection: SortDirection) {
    navigate((params) => {
      params.set('sort', sortKey)
      params.set('dir', sortDirection)
      params.delete('page')
    }, false)
  }

  function onFiltersChange(patch: Record<string, string | null>) {
    navigate((params) => {
      for (const [key, value] of Object.entries(patch)) {
        if (value) params.set(key, value)
        else params.delete(key)
      }
      params.delete('page')
    }, false)
  }

  function onPerPageChange(perPage: number) {
    writeCookie(PER_PAGE_COOKIE, String(perPage))
    navigate((params) => params.delete('page'), false)
  }

  return {
    page,
    sort,
    filters,
    pending,
    onPageChange,
    onSortChange,
    onFiltersChange,
    onPerPageChange,
  }
}
