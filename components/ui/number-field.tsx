'use client'

import * as React from 'react'
import { NumberField as NumberFieldPrimitive } from '@base-ui/react/number-field'
import { cn } from 'cn'
import { MinusIcon, PlusIcon } from 'lucide-react'

type NumberFieldLabels = {
  decrement: string
  increment: string
}

const DEFAULT_LABELS: NumberFieldLabels = {
  decrement: 'Decrease',
  increment: 'Increase',
}

const stepperClassName =
  "flex size-6 shrink-0 items-center justify-center rounded-xl text-muted-foreground transition-colors outline-none select-none hover:bg-muted hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/30 data-disabled:pointer-events-none data-disabled:opacity-50 dark:hover:bg-muted/50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-3.5"

function NumberField({
  className,
  labels,
  placeholder,
  inputClassName,
  'aria-label': ariaLabel,
  'aria-labelledby': ariaLabelledBy,
  'aria-describedby': ariaDescribedBy,
  'aria-invalid': ariaInvalid,
  ...props
}: NumberFieldPrimitive.Root.Props & {
  labels?: Partial<NumberFieldLabels>
  placeholder?: string
  inputClassName?: string
  'aria-label'?: string
  'aria-labelledby'?: string
  'aria-describedby'?: string
  'aria-invalid'?: boolean
}) {
  const words = { ...DEFAULT_LABELS, ...labels }

  return (
    <NumberFieldPrimitive.Root
      data-slot="number-field"
      className={cn(
        'group/number-field w-full min-w-0 data-disabled:opacity-50',
        className,
      )}
      {...props}
    >
      <NumberFieldPrimitive.Group
        data-slot="number-field-group"
        className="flex h-8 w-full min-w-0 items-center gap-0.5 rounded-2xl border border-control-border bg-input/50 px-1 transition-[color,box-shadow] duration-200 has-[input:focus-visible]:border-ring has-[input:focus-visible]:ring-3 has-[input:focus-visible]:ring-ring/30 has-aria-invalid:border-destructive has-aria-invalid:ring-3 has-aria-invalid:ring-destructive/20 data-disabled:pointer-events-none dark:has-aria-invalid:border-destructive/50 dark:has-aria-invalid:ring-destructive/40"
      >
        <NumberFieldPrimitive.Decrement
          data-slot="number-field-decrement"
          aria-label={words.decrement}
          className={stepperClassName}
        >
          <MinusIcon />
        </NumberFieldPrimitive.Decrement>
        <NumberFieldPrimitive.Input
          data-slot="number-field-input"
          placeholder={placeholder}
          aria-label={ariaLabel}
          aria-labelledby={ariaLabelledBy}
          aria-describedby={ariaDescribedBy}
          aria-invalid={ariaInvalid || undefined}
          className={cn(
            'h-full w-full min-w-0 flex-1 bg-transparent px-1 text-center text-base tabular-nums outline-none placeholder:text-muted-foreground disabled:cursor-not-allowed md:text-sm',
            inputClassName,
          )}
        />
        <NumberFieldPrimitive.Increment
          data-slot="number-field-increment"
          aria-label={words.increment}
          className={stepperClassName}
        >
          <PlusIcon />
        </NumberFieldPrimitive.Increment>
      </NumberFieldPrimitive.Group>
    </NumberFieldPrimitive.Root>
  )
}

export { NumberField }
export type { NumberFieldLabels }
