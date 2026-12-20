'use client'

import * as React from 'react'
import { cn } from 'cn'
import { ClockIcon } from 'lucide-react'

type TimePickerLabels = {
  hour: string
  minute: string
  empty: string
}

const DEFAULT_LABELS: TimePickerLabels = {
  hour: 'Hours',
  minute: 'Minutes',
  empty: 'Empty',
}

type Segment = 'hour' | 'minute'
type Segments = Record<Segment, number | null>

const LIMITS: Record<Segment, number> = { hour: 23, minute: 59 }

function parse(value: string | undefined): Segments {
  const match = /^(\d{1,2}):(\d{2})$/.exec(value ?? '')
  if (!match) {
    return { hour: null, minute: null }
  }
  const hour = Number(match[1])
  const minute = Number(match[2])
  if (hour > 23 || minute > 59) {
    return { hour: null, minute: null }
  }
  return { hour, minute }
}

function pad(value: number) {
  return String(value).padStart(2, '0')
}

function format(segments: Segments) {
  return segments.hour === null || segments.minute === null
    ? ''
    : `${pad(segments.hour)}:${pad(segments.minute)}`
}

function TimePicker({
  id,
  name,
  value,
  defaultValue,
  onValueChange,
  minuteStep = 1,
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
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  minuteStep?: number
  disabled?: boolean
  labels?: Partial<TimePickerLabels>
  className?: string
  'aria-label'?: string
  'aria-labelledby'?: string
  'aria-describedby'?: string
  'aria-invalid'?: boolean
}) {
  const words = { ...DEFAULT_LABELS, ...labels }
  const [segments, setSegments] = React.useState<Segments>(() =>
    parse(value ?? defaultValue),
  )
  const [seenValue, setSeenValue] = React.useState(value)
  if (value !== seenValue) {
    setSeenValue(value)
    if (value !== undefined && value !== format(segments)) {
      setSegments(parse(value))
    }
  }
  const pending = React.useRef<string>('')
  const refs = {
    hour: React.useRef<HTMLSpanElement>(null),
    minute: React.useRef<HTMLSpanElement>(null),
  }

  function update(next: Segments) {
    const before = format(segments)
    setSegments(next)
    const after = format(next)
    if (after !== before) {
      onValueChange?.(after)
    }
  }

  function step(segment: Segment, direction: 1 | -1) {
    const size = segment === 'minute' ? minuteStep : 1
    const span = LIMITS[segment] + 1
    const current = segments[segment]
    let next: number
    if (current === null) {
      next = direction === 1 ? 0 : span - size
    } else if (direction === 1) {
      next = (Math.floor(current / size) * size + size) % span
    } else {
      next = (Math.ceil(current / size) * size - size + span) % span
    }
    update({ ...segments, [segment]: next })
  }

  function move(segment: Segment) {
    pending.current = ''
    refs[segment].current?.focus()
  }

  function type(segment: Segment, digit: number) {
    const limit = LIMITS[segment]
    const tens = Math.floor(limit / 10)
    if (pending.current === '') {
      update({ ...segments, [segment]: digit })
      if (digit > tens) {
        if (segment === 'hour') {
          move('minute')
        }
        return
      }
      pending.current = String(digit)
      return
    }
    const combined = Number(pending.current) * 10 + digit
    pending.current = ''
    update({
      ...segments,
      [segment]: combined <= limit ? combined : digit,
    })
    if (segment === 'hour') {
      move('minute')
    }
  }

  function onKeyDown(segment: Segment, event: React.KeyboardEvent) {
    if (disabled) {
      return
    }
    const other: Segment = segment === 'hour' ? 'minute' : 'hour'
    if (/^\d$/.test(event.key)) {
      event.preventDefault()
      type(segment, Number(event.key))
      return
    }
    switch (event.key) {
      case 'ArrowUp':
        event.preventDefault()
        pending.current = ''
        step(segment, 1)
        break
      case 'ArrowDown':
        event.preventDefault()
        pending.current = ''
        step(segment, -1)
        break
      case 'ArrowRight':
        event.preventDefault()
        if (segment === 'hour') {
          move(other)
        }
        break
      case 'ArrowLeft':
        event.preventDefault()
        if (segment === 'minute') {
          move(other)
        }
        break
      case 'Home':
        event.preventDefault()
        pending.current = ''
        update({ ...segments, [segment]: 0 })
        break
      case 'End':
        event.preventDefault()
        pending.current = ''
        update({
          ...segments,
          [segment]:
            segment === 'minute'
              ? LIMITS.minute - (LIMITS.minute % minuteStep)
              : LIMITS.hour,
        })
        break
      case 'Backspace':
      case 'Delete':
        event.preventDefault()
        pending.current = ''
        update({ ...segments, [segment]: null })
        break
    }
  }

  function renderSegment(segment: Segment) {
    const current = segments[segment]
    return (
      <span
        ref={refs[segment]}
        role="spinbutton"
        id={segment === 'hour' ? id : undefined}
        tabIndex={disabled ? -1 : 0}
        data-slot="time-picker-segment"
        data-segment={segment}
        data-empty={current === null || undefined}
        aria-label={words[segment]}
        aria-valuenow={current ?? undefined}
        aria-valuemin={0}
        aria-valuemax={LIMITS[segment]}
        aria-valuetext={current === null ? words.empty : pad(current)}
        aria-disabled={disabled || undefined}
        aria-invalid={ariaInvalid || undefined}
        className="rounded-md px-0.5 tabular-nums caret-transparent outline-none focus-visible:bg-primary focus-visible:text-primary-foreground data-empty:text-muted-foreground"
        onKeyDown={(event) => onKeyDown(segment, event)}
        onBlur={() => {
          pending.current = ''
        }}
      >
        {current === null ? '--' : pad(current)}
      </span>
    )
  }

  return (
    <div
      role="group"
      data-slot="time-picker"
      data-disabled={disabled || undefined}
      aria-label={ariaLabel}
      aria-labelledby={ariaLabelledBy}
      aria-describedby={ariaDescribedBy}
      className={cn(
        'flex h-8 w-fit min-w-0 items-center gap-2 rounded-2xl border border-control-border bg-input/50 px-2.5 text-base transition-[color,box-shadow] duration-200 focus-within:border-ring focus-within:ring-3 focus-within:ring-ring/30 has-aria-invalid:border-destructive has-aria-invalid:ring-3 has-aria-invalid:ring-destructive/20 data-disabled:pointer-events-none data-disabled:cursor-not-allowed data-disabled:opacity-50 md:text-sm dark:has-aria-invalid:border-destructive/50 dark:has-aria-invalid:ring-destructive/40',
        className,
      )}
    >
      <ClockIcon aria-hidden className="size-4 text-muted-foreground" />
      <span className="flex items-center">
        {renderSegment('hour')}
        <span aria-hidden className="text-muted-foreground">
          :
        </span>
        {renderSegment('minute')}
      </span>
      {name && <input type="hidden" name={name} value={format(segments)} />}
    </div>
  )
}

export { TimePicker }
export type { TimePickerLabels }
