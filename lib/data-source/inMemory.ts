import type { SortState } from '@/types/dataTable'
import type { DataSource, ListQuery, Page } from './types'

export interface Collection<T> {
  idField: string
  records: T[]
}

export type CollectionMap = Record<string, Collection<unknown>>

function getField(record: unknown, key: string): unknown {
  return (record as Record<string, unknown>)[key]
}

function matchesFilters(record: unknown, filters?: Record<string, string>) {
  if (!filters) return true
  return Object.entries(filters).every(([key, value]) => {
    if (value === '') return true
    const field = getField(record, key)
    if (field == null) return false
    return String(field).toLowerCase().includes(value.toLowerCase())
  })
}

function matchesExactly(record: unknown, where?: Record<string, string>) {
  if (!where) return true
  return Object.entries(where).every(
    ([key, value]) => String(getField(record, key)) === value,
  )
}

function compareBy(sort: SortState) {
  return (a: unknown, b: unknown): number => {
    const av = getField(a, sort.sortKey)
    const bv = getField(b, sort.sortKey)
    let cmp: number
    if (typeof av === 'number' && typeof bv === 'number') {
      cmp = av - bv
    } else {
      cmp = String(av ?? '').localeCompare(String(bv ?? ''))
    }
    return sort.sortDirection === 'asc' ? cmp : -cmp
  }
}

export function createInMemoryDataSource(
  collections: CollectionMap,
): DataSource {
  function requireCollection(name: string): Collection<unknown> {
    const entry = collections[name]
    if (!entry) throw new Error(`Unknown collection: ${name}`)
    return entry
  }

  return {
    async list<T>(collection: string, query: ListQuery): Promise<Page<T>> {
      const entry = requireCollection(collection)
      let rows = entry.records.slice()
      rows = rows.filter((r) => matchesFilters(r, query.filters))
      if (query.sort) rows.sort(compareBy(query.sort))

      const total = rows.length
      const perPage = Math.max(1, query.perPage)
      const lastPage = Math.max(1, Math.ceil(total / perPage))
      const page = Math.min(Math.max(1, query.page), lastPage)
      const start = (page - 1) * perPage
      const items = rows.slice(start, start + perPage) as T[]

      return { items, total, page, perPage, lastPage }
    },

    async find<T>(collection: string, id: string): Promise<T | null> {
      const entry = requireCollection(collection)
      const found = entry.records.find(
        (r) => String(getField(r, entry.idField)) === id,
      )
      return (found as T) ?? null
    },

    async count(collection: string, where?: Record<string, string>) {
      return requireCollection(collection).records.filter((r) =>
        matchesExactly(r, where),
      ).length
    },
  }
}
