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

  function indexOf(entry: Collection<unknown>, id: string): number {
    return entry.records.findIndex(
      (r) => String(getField(r, entry.idField)) === id,
    )
  }

  return {
    async list<T>(collection: string, query: ListQuery): Promise<Page<T>> {
      const entry = requireCollection(collection)
      const rows = entry.records.filter((r) => matchesFilters(r, query.filters))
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
      const index = indexOf(entry, id)
      return index === -1 ? null : (entry.records[index] as T)
    },

    async count(collection: string, where?: Record<string, string>) {
      return requireCollection(collection).records.filter((r) =>
        matchesExactly(r, where),
      ).length
    },

    async update<T>(
      collection: string,
      id: string,
      patch: Record<string, unknown>,
    ): Promise<T | null> {
      const entry = requireCollection(collection)
      const index = indexOf(entry, id)
      if (index === -1) return null
      const updated = { ...(entry.records[index] as object), ...patch }
      entry.records[index] = updated
      return updated as T
    },

    async remove(collection: string, id: string): Promise<boolean> {
      const entry = requireCollection(collection)
      const index = indexOf(entry, id)
      if (index === -1) return false
      entry.records.splice(index, 1)
      return true
    },
  }
}
