'use client'

import {
  useState,
  useSyncExternalStore,
  type CSSProperties,
  type ReactNode,
} from 'react'
import {
  type ColumnDef,
  type ColumnVisibilityState,
  type RowData,
  columnVisibilityFeature,
  flexRender,
  metaHelper,
  tableFeatures,
  useTable,
} from '@tanstack/react-table'
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronsUpDown,
  ChevronUp,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardAction,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import DataTableColumnVisibility from '@/components/common/DataTableColumnVisibility'
import {
  PAGE_SIZES,
  type DataTableColumnMeta,
  type PaginationState,
  type SortDirection,
  type SortState,
} from '@/types/dataTable'

export const dataTableFeatures = tableFeatures({
  columnVisibilityFeature,
  columnMeta: metaHelper<DataTableColumnMeta>(),
})

export type DataTableColumnDef<TData extends RowData> = ColumnDef<
  typeof dataTableFeatures,
  TData,
  unknown
>

export interface DataTableLabels {
  loading: string
  empty: string
  total: (count: number) => string
  perPage: string
  pageSize: (size: number) => string
  page: (current: number, last: number) => string
  previousPage: string
  nextPage: string
  columns: string
  toggleColumns: string
  reset: string
}

const DEFAULT_LABELS: DataTableLabels = {
  loading: 'Loading…',
  empty: 'No data',
  total: (count) => `${count} total`,
  perPage: 'Per page',
  pageSize: (size) => `${size} / page`,
  page: (current, last) => `${current} / ${last}`,
  previousPage: 'Previous page',
  nextPage: 'Next page',
  columns: 'Columns',
  toggleColumns: 'Toggle columns',
  reset: 'Reset',
}

export interface DataTableProps<TData extends RowData> {
  columns: DataTableColumnDef<TData>[]
  data: TData[]
  trackBy?: keyof TData | ((row: TData) => string)
  loading?: boolean
  title?: string
  headerActions?: ReactNode
  sortState?: SortState
  onSortChange?: (sortKey: string, sortDirection: SortDirection) => void
  pagination?: PaginationState
  onPageChange?: (page: number) => void
  onPageSizeChange?: (pageSize: number) => void
  columnPicker?: boolean
  storageKey?: string
  labels?: Partial<DataTableLabels>
}

type VisibilityUpdate =
  | ColumnVisibilityState
  | ((previous: ColumnVisibilityState) => ColumnVisibilityState)

const STORAGE_PREFIX = 'next-base-column-visibility-'
const storageListeners = new Set<() => void>()

function subscribeStorage(listener: () => void) {
  storageListeners.add(listener)
  window.addEventListener('storage', listener)
  return () => {
    storageListeners.delete(listener)
    window.removeEventListener('storage', listener)
  }
}

function readStorage(storageKey: string | undefined): string | null {
  if (!storageKey) return null
  try {
    return localStorage.getItem(STORAGE_PREFIX + storageKey)
  } catch {
    return null
  }
}

function writeStorage(storageKey: string, value: string | null) {
  try {
    if (value === null) localStorage.removeItem(STORAGE_PREFIX + storageKey)
    else localStorage.setItem(STORAGE_PREFIX + storageKey, value)
  } catch {
    return
  }
  for (const listener of storageListeners) listener()
}

function parseVisibility(raw: string | null): ColumnVisibilityState | null {
  if (!raw) return null
  try {
    const parsed: unknown = JSON.parse(raw)
    if (
      typeof parsed === 'object' &&
      parsed !== null &&
      !Array.isArray(parsed) &&
      Object.values(parsed).every((v) => typeof v === 'boolean')
    ) {
      return parsed as ColumnVisibilityState
    }
  } catch {
    return null
  }
  return null
}

function columnId<TData extends RowData>(
  column: DataTableColumnDef<TData>,
): string | undefined {
  if (column.id) return column.id
  return 'accessorKey' in column ? String(column.accessorKey) : undefined
}

function defaultVisibility<TData extends RowData>(
  columns: DataTableColumnDef<TData>[],
): ColumnVisibilityState {
  const result: ColumnVisibilityState = {}
  for (const column of columns) {
    const id = columnId(column)
    if (id && column.meta?.defaultHidden) result[id] = false
  }
  return result
}

function columnStyle(meta?: DataTableColumnMeta): CSSProperties | undefined {
  if (meta?.sticky !== 'left' && !meta?.minWidthPx) return undefined
  return {
    left: meta.sticky === 'left' ? (meta.stickyOffsetPx ?? 0) : undefined,
    minWidth: meta.minWidthPx,
  }
}

function ariaSort(
  sortable: boolean,
  active: boolean,
  ascending: boolean,
): 'ascending' | 'descending' | 'none' | undefined {
  if (!sortable) return undefined
  if (!active) return 'none'
  return ascending ? 'ascending' : 'descending'
}

const PAGE_SIZE_VALUES = PAGE_SIZES.map(String)

function MessageRow({
  colSpan,
  testId,
  children,
}: {
  colSpan: number
  testId: string
  children: ReactNode
}) {
  return (
    <TableRow>
      <TableCell colSpan={colSpan} className="p-0">
        <div
          data-testid={testId}
          className="sticky left-0 w-full max-w-dvw py-8 text-center text-muted-foreground"
        >
          {children}
        </div>
      </TableCell>
    </TableRow>
  )
}

export default function DataTable<TData extends RowData>({
  columns,
  data,
  trackBy,
  loading,
  title,
  headerActions,
  sortState,
  onSortChange,
  pagination,
  onPageChange,
  onPageSizeChange,
  columnPicker,
  storageKey,
  labels,
}: DataTableProps<TData>) {
  const text = { ...DEFAULT_LABELS, ...labels }
  const defaults = defaultVisibility(columns)
  const stored = useSyncExternalStore(
    subscribeStorage,
    () => readStorage(storageKey),
    () => null,
  )
  const [local, setLocal] = useState<ColumnVisibilityState | null>(null)
  const chosen = storageKey ? parseVisibility(stored) : local
  const columnVisibility = { ...defaults, ...chosen }

  function setColumnVisibility(update: VisibilityUpdate) {
    const next =
      typeof update === 'function' ? update(columnVisibility) : update
    if (storageKey) writeStorage(storageKey, JSON.stringify(next))
    else setLocal(next)
  }

  function resetColumnVisibility() {
    if (storageKey) writeStorage(storageKey, null)
    else setLocal(null)
  }

  const table = useTable({
    features: dataTableFeatures,
    data,
    columns,
    state: { columnVisibility },
    onColumnVisibilityChange: setColumnVisibility,
  })

  const pickerOptions = columnPicker
    ? table
        .getAllLeafColumns()
        .filter((column) => column.columnDef.meta?.hideable !== false)
        .map((column) => ({
          id: column.id,
          label:
            typeof column.columnDef.header === 'string'
              ? column.columnDef.header
              : column.id,
        }))
    : undefined

  function rowKey(row: TData, index: number): string {
    if (!trackBy) return String(index)
    if (typeof trackBy === 'function') return trackBy(row)
    return String(row[trackBy])
  }

  const colSpan = table.getVisibleLeafColumns().length
  const rows = table.getRowModel().rows
  const showHeader = Boolean(title || pickerOptions || headerActions)

  return (
    <Card className="flex min-h-0 flex-1 flex-col">
      {showHeader && (
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            {title}
            {pagination && (
              <Badge variant="secondary" className="text-xs font-normal">
                {pagination.total}
              </Badge>
            )}
          </CardTitle>
          <CardAction>
            <div className="flex items-center gap-2">
              {pickerOptions && (
                <DataTableColumnVisibility
                  options={pickerOptions}
                  columnVisibility={columnVisibility}
                  onColumnVisibilityChange={setColumnVisibility}
                  onReset={resetColumnVisibility}
                  labels={text}
                />
              )}
              {headerActions}
            </div>
          </CardAction>
        </CardHeader>
      )}

      <CardContent className="min-h-0 flex-1 p-0">
        <Table containerClassName="h-full overflow-auto" aria-busy={loading}>
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => {
                  const meta = header.column.columnDef.meta
                  const sortingField = meta?.sortingField
                  const isSortable = !!sortingField && !!onSortChange
                  const isActive = sortState?.sortKey === sortingField
                  const ascending = sortState?.sortDirection === 'asc'
                  const content = flexRender(
                    header.column.columnDef.header,
                    header.getContext(),
                  )

                  return (
                    <TableHead
                      key={header.id}
                      className={cn(
                        'sticky top-0 bg-table-header',
                        meta?.sticky === 'left' ? 'z-30' : 'z-20',
                      )}
                      style={columnStyle(meta)}
                      aria-sort={ariaSort(isSortable, isActive, ascending)}
                    >
                      {header.isPlaceholder ? null : isSortable ? (
                        <button
                          type="button"
                          className="flex items-center gap-1 hover:text-foreground"
                          onClick={() =>
                            onSortChange(
                              sortingField,
                              isActive && ascending ? 'desc' : 'asc',
                            )
                          }
                        >
                          {content}
                          {!isActive ? (
                            <ChevronsUpDown className="size-3.5 text-muted-foreground" />
                          ) : ascending ? (
                            <ChevronUp className="size-3.5" />
                          ) : (
                            <ChevronDown className="size-3.5" />
                          )}
                        </button>
                      ) : (
                        content
                      )}
                    </TableHead>
                  )
                })}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {loading ? (
              <MessageRow colSpan={colSpan} testId="datatable-loading">
                {text.loading}
              </MessageRow>
            ) : rows.length === 0 ? (
              <MessageRow colSpan={colSpan} testId="datatable-empty">
                {text.empty}
              </MessageRow>
            ) : (
              rows.map((row, index) => (
                <TableRow key={rowKey(row.original, index)}>
                  {row.getVisibleCells().map((cell) => {
                    const meta = cell.column.columnDef.meta
                    const value = cell.getValue()
                    return (
                      <TableCell
                        key={cell.id}
                        title={
                          meta?.truncate && typeof value === 'string'
                            ? value
                            : undefined
                        }
                        className={cn(
                          meta?.truncate && 'max-w-52 truncate',
                          meta?.sticky === 'left' && 'sticky z-10 bg-card',
                        )}
                        style={columnStyle(meta)}
                      >
                        {flexRender(
                          cell.column.columnDef.cell,
                          cell.getContext(),
                        )}
                      </TableCell>
                    )
                  })}
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </CardContent>

      {pagination && onPageChange && (
        <CardFooter className="justify-between border-t pt-4">
          <div className="text-sm text-muted-foreground">
            {text.total(pagination.total)}
          </div>
          <div className="flex items-center gap-2">
            {onPageSizeChange && (
              <Select
                items={PAGE_SIZE_VALUES.map((value) => ({
                  value,
                  label: text.pageSize(Number(value)),
                }))}
                value={String(pagination.perPage)}
                onValueChange={(v) => onPageSizeChange(Number(v))}
              >
                <SelectTrigger
                  size="sm"
                  className="w-28"
                  aria-label={text.perPage}
                >
                  <SelectValue />
                </SelectTrigger>
                <SelectContent
                  side="top"
                  align="end"
                  alignItemWithTrigger={false}
                >
                  {PAGE_SIZE_VALUES.map((value) => (
                    <SelectItem key={value} value={value}>
                      {text.pageSize(Number(value))}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
            <div className="flex items-center gap-1">
              <Button
                variant="outline"
                size="icon-sm"
                aria-label={text.previousPage}
                disabled={pagination.currentPage <= 1}
                onClick={() => onPageChange(pagination.currentPage - 1)}
              >
                <ChevronLeft className="size-4" />
              </Button>
              <span className="px-2 text-sm">
                {text.page(pagination.currentPage, pagination.lastPage)}
              </span>
              <Button
                variant="outline"
                size="icon-sm"
                aria-label={text.nextPage}
                disabled={pagination.currentPage >= pagination.lastPage}
                onClick={() => onPageChange(pagination.currentPage + 1)}
              >
                <ChevronRight className="size-4" />
              </Button>
            </div>
          </div>
        </CardFooter>
      )}
    </Card>
  )
}
