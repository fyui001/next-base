import type { SortState } from '@/types/dataTable'

export interface ListQuery {
  page: number
  perPage: number
  sort?: SortState
  filters?: Record<string, string>
}

export interface Page<T> {
  items: T[]
  total: number
  page: number
  perPage: number
  lastPage: number
}

export interface DataSource {
  list<T>(collection: string, query: ListQuery): Promise<Page<T>>
  find<T>(collection: string, id: string): Promise<T | null>
  count(collection: string, where?: Record<string, string>): Promise<number>
}
