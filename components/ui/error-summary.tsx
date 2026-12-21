'use client'

import * as React from 'react'
import { CircleAlertIcon } from 'lucide-react'
import { cn } from 'cn'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'

export interface ErrorSummaryItem {
  fieldId: string
  message: string
}

function focusOnMount(node: HTMLElement | null) {
  node?.focus()
}

function goToField(event: React.MouseEvent<HTMLAnchorElement>, id: string) {
  const field = document.getElementById(id)
  if (!field) return
  event.preventDefault()
  const label = document.querySelector(`label[for="${CSS.escape(id)}"]`)
  const target = label ?? field
  target.scrollIntoView({ block: 'center' })
  field.focus({ preventScroll: true })
}

function ErrorSummary({
  title = 'There is a problem',
  errors,
  autoFocus = true,
  className,
  ...props
}: Omit<React.ComponentProps<'div'>, 'title' | 'children'> & {
  title?: string
  errors: ErrorSummaryItem[]
}) {
  if (errors.length === 0) return null

  return (
    <Alert
      ref={autoFocus ? focusOnMount : undefined}
      tabIndex={-1}
      variant="destructive"
      data-slot="error-summary"
      className={cn(
        'outline-none focus-visible:ring-3 focus-visible:ring-destructive/30',
        className,
      )}
      {...props}
    >
      <CircleAlertIcon />
      <AlertTitle>
        <h2>{title}</h2>
      </AlertTitle>
      <AlertDescription>
        <ul className="flex flex-col gap-1">
          {errors.map((error) => (
            <li key={error.fieldId}>
              <a
                href={`#${error.fieldId}`}
                onClick={(event) => goToField(event, error.fieldId)}
              >
                {error.message}
              </a>
            </li>
          ))}
        </ul>
      </AlertDescription>
    </Alert>
  )
}

export { ErrorSummary }
