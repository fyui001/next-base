export type SortDirection = 'asc' | 'desc'

export interface DataTableColumnMeta {
  sortingField?: string
  truncate?: boolean
  sticky?: 'left'
  minWidthPx?: number
  stickyOffsetPx?: number
  hideable?: boolean
  defaultHidden?: boolean
}

export interface SortState {
  sortKey: string
  sortDirection: SortDirection
}

export interface PaginationState {
  currentPage: number
  lastPage: number
  perPage: number
  total: number
}

export const PAGE_SIZES = [20, 50, 100, 200] as const

export type PageSize = (typeof PAGE_SIZES)[number]
