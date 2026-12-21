'use client'

import * as React from 'react'
import { Combobox as ComboboxPrimitive } from '@base-ui/react/combobox'
import { cn } from 'cn'
import { XIcon } from 'lucide-react'

import {
  ComboboxContent,
  ComboboxEmpty,
  ComboboxItem,
  ComboboxList,
} from '@/components/ui/combobox'

type TagInputLabels = {
  tags: string
  remove: (tag: string) => string
  chipHint: string
  inputHint: (count: number) => string
  empty: string
  suggestions: string
}

const DEFAULT_LABELS: TagInputLabels = {
  tags: 'Tags',
  remove: (tag) => `Remove ${tag}`,
  chipHint: 'Press Backspace or Delete to remove',
  inputHint: (count) =>
    `${count} added. Press Enter or comma to add. From the start of the input, press Left Arrow to reach the tags`,
  empty: 'No suggestions',
  suggestions: 'Suggestions',
}

function TagInput({
  id,
  name,
  value,
  defaultValue,
  onValueChange,
  suggestions,
  placeholder,
  disabled = false,
  labels,
  className,
  'aria-label': ariaLabel,
  'aria-labelledby': ariaLabelledBy,
  'aria-describedby': ariaDescribedBy,
  'aria-invalid': ariaInvalid,
}: {
  id?: string
  name?: string
  value?: string[]
  defaultValue?: string[]
  onValueChange?: (tags: string[]) => void
  suggestions?: string[]
  placeholder?: string
  disabled?: boolean
  labels?: Partial<TagInputLabels>
  className?: string
  'aria-label'?: string
  'aria-labelledby'?: string
  'aria-describedby'?: string
  'aria-invalid'?: boolean
}) {
  const words = { ...DEFAULT_LABELS, ...labels }
  const [ownTags, setOwnTags] = React.useState<string[]>(defaultValue ?? [])
  const [text, setText] = React.useState('')
  const anchorRef = React.useRef<HTMLDivElement | null>(null)
  const tags = value ?? ownTags

  function commit(next: string[]) {
    if (value === undefined) {
      setOwnTags(next)
    }
    onValueChange?.(next)
  }

  function addTyped() {
    const tag = text.trim()
    setText('')
    if (tag && !tags.includes(tag)) {
      commit([...tags, tag])
    }
  }

  return (
    <ComboboxPrimitive.Root
      multiple
      name={name}
      disabled={disabled}
      items={suggestions ?? []}
      open={suggestions && suggestions.length > 0 ? undefined : false}
      value={tags}
      onValueChange={(next) => commit(next as string[])}
      inputValue={text}
      onInputValueChange={(next) => setText(next)}
    >
      <ComboboxPrimitive.Chips
        ref={anchorRef}
        data-slot="tag-input"
        aria-label={tags.length > 0 ? words.tags : undefined}
        className={cn(
          'flex min-h-8 w-full min-w-0 cursor-text flex-wrap items-center gap-1 rounded-2xl border border-control-border bg-input/50 px-2.5 py-1 text-sm transition-[color,box-shadow] duration-200 focus-within:border-ring focus-within:ring-3 focus-within:ring-ring/30 has-aria-invalid:border-destructive has-aria-invalid:ring-3 has-aria-invalid:ring-destructive/20 has-data-[slot=tag-input-chip]:px-1 has-disabled:pointer-events-none has-disabled:opacity-50 dark:has-aria-invalid:border-destructive/50 dark:has-aria-invalid:ring-destructive/40',
          className,
        )}
      >
        {tags.map((tag) => (
          <ComboboxPrimitive.Chip
            key={tag}
            data-slot="tag-input-chip"
            aria-label={tag}
            aria-description={words.chipHint}
            className="flex h-6 max-w-full min-w-0 items-center gap-0.5 rounded-xl bg-secondary ps-2 pe-0.5 text-xs font-medium text-secondary-foreground outline-none focus-visible:ring-3 focus-visible:ring-ring/30 data-highlighted:ring-3 data-highlighted:ring-ring/30"
          >
            <span className="truncate">{tag}</span>
            <ComboboxPrimitive.ChipRemove
              data-slot="tag-input-chip-remove"
              aria-label={words.remove(tag)}
              className="flex size-5 shrink-0 items-center justify-center rounded-lg text-muted-foreground hover:bg-foreground/10 hover:text-foreground"
            >
              <XIcon aria-hidden className="size-3" />
            </ComboboxPrimitive.ChipRemove>
          </ComboboxPrimitive.Chip>
        ))}
        <ComboboxPrimitive.Input
          id={id}
          data-slot="tag-input-input"
          placeholder={tags.length > 0 ? undefined : placeholder}
          aria-label={ariaLabel}
          aria-labelledby={ariaLabelledBy}
          aria-describedby={ariaDescribedBy}
          aria-invalid={ariaInvalid || undefined}
          aria-description={words.inputHint(tags.length)}
          className="h-6 min-w-16 flex-1 bg-transparent px-1 text-base outline-none placeholder:text-muted-foreground md:text-sm"
          onKeyDown={(event) => {
            const input = event.currentTarget
            if (event.key === ',') {
              event.preventDefault()
              addTyped()
              return
            }
            if (event.key !== 'Enter') {
              return
            }
            if (event.nativeEvent.isComposing || event.keyCode === 229) {
              return
            }
            if (
              text.trim() !== '' &&
              !input.getAttribute('aria-activedescendant')
            ) {
              event.preventDefault()
              event.preventBaseUIHandler()
              addTyped()
            }
          }}
        />
      </ComboboxPrimitive.Chips>
      {suggestions && suggestions.length > 0 && (
        <ComboboxContent anchor={anchorRef}>
          <ComboboxEmpty>{words.empty}</ComboboxEmpty>
          <ComboboxList aria-label={words.suggestions}>
            {(item: string) => (
              <ComboboxItem key={item} value={item}>
                {item}
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent>
      )}
    </ComboboxPrimitive.Root>
  )
}

export { TagInput }
export type { TagInputLabels }
