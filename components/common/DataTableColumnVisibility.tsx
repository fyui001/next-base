'use client'

import { SlidersHorizontal } from 'lucide-react'
import type { ColumnVisibilityState } from '@tanstack/react-table'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'

interface DataTableColumnVisibilityProps {
  options: { id: string; label: string }[]
  columnVisibility: ColumnVisibilityState
  onColumnVisibilityChange: (next: ColumnVisibilityState) => void
  onReset: () => void
  labels: { columns: string; toggleColumns: string; reset: string }
}

export default function DataTableColumnVisibility({
  options,
  columnVisibility,
  onColumnVisibilityChange,
  onReset,
  labels,
}: DataTableColumnVisibilityProps) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button variant="outline" size="sm">
            <SlidersHorizontal className="size-4" />
            {labels.columns}
          </Button>
        }
      />
      <DropdownMenuContent align="end" className="w-48">
        <DropdownMenuGroup>
          <DropdownMenuLabel>{labels.toggleColumns}</DropdownMenuLabel>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        {options.map((option) => (
          <DropdownMenuCheckboxItem
            key={option.id}
            checked={columnVisibility[option.id] !== false}
            onCheckedChange={(value) =>
              onColumnVisibilityChange({
                ...columnVisibility,
                [option.id]: Boolean(value),
              })
            }
          >
            {option.label}
          </DropdownMenuCheckboxItem>
        ))}
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={onReset}>{labels.reset}</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
