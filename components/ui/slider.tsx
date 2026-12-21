'use client'

import * as React from 'react'
import { Slider as SliderPrimitive } from '@base-ui/react/slider'
import { cn } from 'cn'

type SliderContextValue = {
  min: number
  max: number
  thumbs: number
}

const SliderContext = React.createContext<SliderContextValue>({
  min: 0,
  max: 100,
  thumbs: 1,
})

function Slider({
  className,
  min = 0,
  max = 100,
  value,
  defaultValue,
  thumbAlignment = 'edge',
  ...props
}: SliderPrimitive.Root.Props) {
  const current = value ?? defaultValue
  const thumbs = Array.isArray(current) ? current.length : 1
  const context = React.useMemo(
    () => ({ min, max, thumbs }),
    [min, max, thumbs],
  )

  return (
    <SliderContext value={context}>
      <SliderPrimitive.Root
        aria-disabled={props.disabled || undefined}
        data-slot="slider"
        min={min}
        max={max}
        value={value}
        defaultValue={defaultValue}
        thumbAlignment={thumbAlignment}
        className={cn(
          'group/slider grid content-start gap-x-4 gap-y-2 w-full data-disabled:opacity-50 data-horizontal:grid-cols-[1fr_auto] data-vertical:inline-grid data-vertical:w-fit data-vertical:grid-cols-[auto_auto] data-vertical:justify-items-center',
          className,
        )}
        {...props}
      />
    </SliderContext>
  )
}

function SliderLabel({ className, ...props }: SliderPrimitive.Label.Props) {
  return (
    <SliderPrimitive.Label
      data-slot="slider-label"
      className={cn(
        'text-sm leading-none font-medium group-data-vertical/slider:col-span-2',
        className,
      )}
      {...props}
    />
  )
}

function SliderValue({ className, ...props }: SliderPrimitive.Value.Props) {
  return (
    <SliderPrimitive.Value
      data-slot="slider-value"
      className={cn(
        'text-sm leading-none text-muted-foreground tabular-nums group-data-horizontal/slider:justify-self-end group-data-vertical/slider:col-span-2',
        className,
      )}
      {...props}
    />
  )
}

function SliderControl({
  className,
  thumbLabels,
  ...props
}: SliderPrimitive.Control.Props & {
  thumbLabels?: readonly string[]
}) {
  const { thumbs } = React.useContext(SliderContext)

  return (
    <SliderPrimitive.Control
      data-slot="slider-control"
      className={cn(
        'relative flex touch-none items-center select-none group-data-disabled/slider:cursor-not-allowed group-data-horizontal/slider:col-span-2 group-data-horizontal/slider:h-5 group-data-horizontal/slider:w-full group-data-vertical/slider:h-40 group-data-vertical/slider:w-5 group-data-vertical/slider:flex-col',
        className,
      )}
      {...props}
    >
      <SliderPrimitive.Track
        data-slot="slider-track"
        className="relative grow rounded-full bg-control-border/40 group-data-horizontal/slider:h-1.5 group-data-horizontal/slider:w-full group-data-vertical/slider:h-full group-data-vertical/slider:w-1.5"
      >
        <SliderPrimitive.Indicator
          data-slot="slider-indicator"
          className="rounded-full bg-primary group-data-horizontal/slider:h-full group-data-vertical/slider:w-full"
        />
        {Array.from({ length: thumbs }, (_, index) => (
          <SliderPrimitive.Thumb
            key={index}
            index={index}
            data-slot="slider-thumb"
            getAriaLabel={thumbLabels ? (i) => thumbLabels[i] : undefined}
            className="block size-4 rounded-full border-2 border-primary bg-background shadow-sm transition-shadow after:absolute after:-inset-2 has-focus-visible:ring-3 has-focus-visible:ring-ring/30 data-dragging:ring-3 data-dragging:ring-ring/30 data-invalid:border-destructive"
          />
        ))}
      </SliderPrimitive.Track>
    </SliderPrimitive.Control>
  )
}

type SliderMark = number | { value: number; label?: React.ReactNode }

function SliderMarks({
  className,
  marks,
  ...props
}: Omit<React.ComponentProps<'div'>, 'children'> & {
  marks: readonly SliderMark[]
}) {
  const { min, max } = React.useContext(SliderContext)

  return (
    <div
      data-slot="slider-marks"
      aria-hidden="true"
      className={cn(
        'relative group-data-horizontal/slider:col-span-2 group-data-horizontal/slider:mx-2 group-data-horizontal/slider:h-5 group-data-vertical/slider:my-2 group-data-vertical/slider:w-8 group-data-vertical/slider:self-stretch',
        className,
      )}
      {...props}
    >
      {marks.map((mark) => {
        const value = typeof mark === 'number' ? mark : mark.value
        const label = typeof mark === 'number' ? mark : (mark.label ?? null)
        const percent = ((value - min) / (max - min)) * 100

        return (
          <span
            key={value}
            data-slot="slider-mark"
            style={
              {
                '--mark-position': `${percent}%`,
              } as React.CSSProperties
            }
            className="absolute flex items-center gap-1 text-xs leading-none text-muted-foreground tabular-nums group-data-horizontal/slider:top-0 group-data-horizontal/slider:left-(--mark-position) group-data-horizontal/slider:-translate-x-1/2 group-data-horizontal/slider:flex-col group-data-vertical/slider:bottom-(--mark-position) group-data-vertical/slider:left-0 group-data-vertical/slider:translate-y-1/2"
          >
            <span className="bg-control-border group-data-horizontal/slider:h-1 group-data-horizontal/slider:w-px group-data-vertical/slider:h-px group-data-vertical/slider:w-1" />
            {label}
          </span>
        )
      })}
    </div>
  )
}

export { Slider, SliderControl, SliderLabel, SliderMarks, SliderValue }
export type { SliderMark }
