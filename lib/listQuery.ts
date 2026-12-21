import { PAGE_SIZES, type PageSize, type SortState } from '@/types/dataTable'

export const PER_PAGE_COOKIE = 'next-base-per-page'
export const DEFAULT_PER_PAGE: PageSize = 20

export interface ParamReader {
  get(name: string): string | null
}

export interface ListConfig {
  defaultSort: SortState
  sortFields: readonly string[]
  filterKeys: readonly string[]
}

export interface ListParams {
  page: number
  sort: SortState
  filters: Record<string, string>
}

export function parsePage(raw: string | null): number {
  return raw !== null && /^[1-9]\d*$/.test(raw) ? Number(raw) : 1
}

export function parsePerPage(raw: string | null | undefined): PageSize {
  const value = Number(raw)
  return PAGE_SIZES.find((size) => size === value) ?? DEFAULT_PER_PAGE
}

export function readListParams(
  params: ParamReader,
  config: ListConfig,
): ListParams {
  const sortKey = params.get('sort')
  const dir = params.get('dir')
  const filters: Record<string, string> = {}
  for (const key of config.filterKeys) {
    const value = params.get(key)
    if (value) filters[key] = value
  }
  return {
    page: parsePage(params.get('page')),
    sort: {
      sortKey:
        sortKey && config.sortFields.includes(sortKey)
          ? sortKey
          : config.defaultSort.sortKey,
      sortDirection:
        dir === 'asc' || dir === 'desc'
          ? dir
          : config.defaultSort.sortDirection,
    },
    filters,
  }
}

export function fromRecord(
  record: Record<string, string | string[] | undefined>,
): ParamReader {
  return {
    get(name) {
      const value = record[name]
      return (Array.isArray(value) ? value[0] : value) ?? null
    },
  }
}
