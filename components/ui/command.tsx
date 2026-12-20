'use client'

import * as React from 'react'
import { Autocomplete } from '@base-ui/react/autocomplete'
import { SearchIcon } from 'lucide-react'
import { cn } from '@/lib/utils'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { InputGroup, InputGroupAddon } from '@/components/ui/input-group'

export interface CommandEntry {
  value: string
  label: string
  keywords?: string[]
  disabled?: boolean
}

export interface CommandSection<T extends CommandEntry = CommandEntry> {
  heading: string
  items: T[]
}

function entryLabel(entry: CommandEntry) {
  return entry.label
}

function isGrouped<T extends CommandEntry>(
  items: readonly T[] | readonly CommandSection<T>[],
): items is readonly CommandSection<T>[] {
  return items.length > 0 && 'heading' in items[0]
}

function Command<T extends CommandEntry>({
  items,
  className,
  children,
}: {
  items: readonly T[] | readonly CommandSection<T>[]
  className?: string
  children: React.ReactNode
}) {
  const { contains } = Autocomplete.useFilter({ sensitivity: 'base' })
  const shared = {
    inline: true,
    open: true,
    autoHighlight: 'always' as const,
    itemToStringValue: entryLabel,
    filter: (entry: CommandEntry, query: string) =>
      [entry.label, ...(entry.keywords ?? [])].some((text) =>
        contains(text, query),
      ),
    onValueChange: (
      _: string,
      details: Autocomplete.Root.ChangeEventDetails,
    ) => {
      if (details.reason === 'item-press') details.cancel()
    },
  }
  const body = (
    <div
      data-slot="command"
      className={cn(
        'flex size-full flex-col overflow-hidden rounded-3xl bg-popover p-1 text-popover-foreground',
        className,
      )}
    >
      {children}
    </div>
  )

  return isGrouped(items) ? (
    <Autocomplete.Root {...shared} items={items}>
      {body}
    </Autocomplete.Root>
  ) : (
    <Autocomplete.Root {...shared} items={items}>
      {body}
    </Autocomplete.Root>
  )
}

function CommandDialog({
  title = 'Command Palette',
  description = 'Search for a command to run...',
  children,
  className,
  showCloseButton = false,
  ...props
}: Omit<React.ComponentProps<typeof Dialog>, 'children'> & {
  title?: string
  description?: string
  className?: string
  showCloseButton?: boolean
  children: React.ReactNode
}) {
  return (
    <Dialog {...props}>
      <DialogContent
        className={cn(
          'top-1/3 translate-y-0 overflow-hidden rounded-3xl! p-0',
          className,
        )}
        showCloseButton={showCloseButton}
      >
        <DialogHeader className="sr-only">
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </DialogHeader>
        {children}
      </DialogContent>
    </Dialog>
  )
}

function CommandInput({
  className,
  ...props
}: React.ComponentProps<typeof Autocomplete.Input>) {
  return (
    <div data-slot="command-input-wrapper" className="p-1 pb-0">
      <InputGroup className="h-8! bg-input/50">
        <Autocomplete.Input
          data-slot="command-input"
          className={cn(
            'w-full bg-transparent px-3 text-sm outline-hidden data-disabled:cursor-not-allowed data-disabled:opacity-50',
            className,
          )}
          {...props}
        />
        <InputGroupAddon>
          <SearchIcon className="size-4 shrink-0 opacity-50" />
        </InputGroupAddon>
      </InputGroup>
    </div>
  )
}

function CommandList({
  className,
  ...props
}: React.ComponentProps<typeof Autocomplete.List>) {
  return (
    <Autocomplete.List
      data-slot="command-list"
      className={cn(
        'no-scrollbar max-h-72 scroll-py-1 overflow-x-hidden overflow-y-auto outline-none',
        className,
      )}
      {...props}
    />
  )
}

function CommandEmpty({
  className,
  ...props
}: React.ComponentProps<typeof Autocomplete.Empty>) {
  return (
    <Autocomplete.Empty
      data-slot="command-empty"
      className={cn('text-center text-sm not-empty:py-6', className)}
      {...props}
    />
  )
}

function CommandGroup<T extends CommandEntry>({
  section,
  className,
  children,
}: {
  section: CommandSection<T>
  className?: string
  children: (entry: T) => React.ReactNode
}) {
  return (
    <Autocomplete.Group
      items={section.items}
      data-slot="command-group"
      className={cn('overflow-hidden p-1 text-foreground', className)}
    >
      <Autocomplete.GroupLabel className="px-2 py-1.5 text-xs font-medium text-muted-foreground">
        {section.heading}
      </Autocomplete.GroupLabel>
      <Autocomplete.Collection>{children}</Autocomplete.Collection>
    </Autocomplete.Group>
  )
}

function CommandSeparator({
  className,
  ...props
}: React.ComponentProps<typeof Autocomplete.Separator>) {
  return (
    <Autocomplete.Separator
      data-slot="command-separator"
      className={cn('my-1 h-px bg-border/50', className)}
      {...props}
    />
  )
}

function CommandItem({
  value,
  onSelect,
  className,
  children,
}: {
  value: CommandEntry
  onSelect?: () => void
  className?: string
  children?: React.ReactNode
}) {
  return (
    <Autocomplete.Item
      value={value}
      disabled={value.disabled}
      onClick={onSelect}
      data-slot="command-item"
      className={cn(
        "group/command-item relative flex min-h-7 cursor-default items-center gap-2 rounded-xl px-2 py-1.5 text-sm outline-hidden select-none in-data-[slot=dialog-content]:rounded-2xl data-disabled:pointer-events-none data-disabled:opacity-50 data-highlighted:bg-muted data-highlighted:text-foreground [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className,
      )}
    >
      {children ?? value.label}
    </Autocomplete.Item>
  )
}

function CommandShortcut({
  className,
  ...props
}: React.ComponentProps<'span'>) {
  return (
    <span
      data-slot="command-shortcut"
      className={cn(
        'ml-auto text-xs tracking-widest text-muted-foreground group-data-highlighted/command-item:text-foreground',
        className,
      )}
      {...props}
    />
  )
}

export {
  Command,
  CommandDialog,
  CommandInput,
  CommandList,
  CommandEmpty,
  CommandGroup,
  CommandItem,
  CommandShortcut,
  CommandSeparator,
}
