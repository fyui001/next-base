'use client'

import * as React from 'react'
import { cn } from 'cn'
import { CheckIcon } from 'lucide-react'

type StepperStep = {
  id: string
  title: string
  description?: string
  disabled?: boolean
}

type StepperStatus = 'complete' | 'current' | 'upcoming'

type StepperLabels = Record<StepperStatus, string>

const DEFAULT_LABELS: StepperLabels = {
  complete: 'Completed',
  current: 'Current step',
  upcoming: 'Not started',
}

function Stepper({
  steps,
  value,
  onStepChange,
  orientation = 'horizontal',
  labels,
  className,
  ...props
}: Omit<React.ComponentProps<'ol'>, 'children'> & {
  steps: StepperStep[]
  value: string
  onStepChange?: (id: string) => void
  orientation?: 'horizontal' | 'vertical'
  labels?: Partial<StepperLabels>
}) {
  const words = { ...DEFAULT_LABELS, ...labels }
  const currentIndex = steps.findIndex((step) => step.id === value)

  return (
    <ol
      data-slot="stepper"
      data-orientation={orientation}
      className={cn(
        'group/stepper flex w-full min-w-0 data-[orientation=vertical]:flex-col',
        className,
      )}
      {...props}
    >
      {steps.map((step, index) => {
        const status: StepperStatus =
          index < currentIndex
            ? 'complete'
            : index === currentIndex
              ? 'current'
              : 'upcoming'
        const last = index === steps.length - 1
        const content = (
          <>
            <span
              aria-hidden
              data-slot="stepper-indicator"
              className="relative z-10 flex size-8 shrink-0 items-center justify-center rounded-full border border-border bg-background text-sm font-medium text-muted-foreground tabular-nums group-data-[status=complete]/step:border-primary group-data-[status=complete]/step:bg-primary group-data-[status=complete]/step:text-primary-foreground group-data-[status=current]/step:border-2 group-data-[status=current]/step:border-primary group-data-[status=current]/step:text-foreground"
            >
              {status === 'complete' ? (
                <CheckIcon className="size-4" />
              ) : (
                index + 1
              )}
            </span>
            <span className="flex min-w-0 flex-col gap-0.5 group-data-[orientation=horizontal]/stepper:items-center">
              <span
                data-slot="stepper-title"
                className="text-sm font-medium text-pretty wrap-break-word group-data-[status=upcoming]/step:text-muted-foreground"
              >
                {step.title}
              </span>
              {step.description && (
                <span
                  data-slot="stepper-description"
                  className="text-xs text-pretty wrap-break-word text-muted-foreground"
                >
                  {step.description}
                </span>
              )}
              <span className="sr-only">{words[status]}</span>
            </span>
          </>
        )
        const bodyClassName =
          'relative flex min-w-0 gap-3 rounded-2xl text-start outline-none group-data-[orientation=horizontal]/stepper:flex-col group-data-[orientation=horizontal]/stepper:items-center group-data-[orientation=horizontal]/stepper:gap-2 group-data-[orientation=horizontal]/stepper:text-center'

        return (
          <li
            key={step.id}
            data-slot="stepper-step"
            data-status={status}
            aria-current={
              !onStepChange && status === 'current' ? 'step' : undefined
            }
            className="group/step relative flex min-w-0 flex-1 flex-col group-data-[orientation=horizontal]/stepper:px-1 group-data-[orientation=vertical]/stepper:pb-6 group-data-[orientation=vertical]/stepper:last:pb-0"
          >
            {!last && (
              <span
                aria-hidden
                data-slot="stepper-connector"
                className="absolute bg-border group-data-[status=complete]/step:bg-primary group-data-[orientation=horizontal]/stepper:top-4 group-data-[orientation=horizontal]/stepper:left-1/2 group-data-[orientation=horizontal]/stepper:h-px group-data-[orientation=horizontal]/stepper:w-full group-data-[orientation=vertical]/stepper:top-8 group-data-[orientation=vertical]/stepper:bottom-0 group-data-[orientation=vertical]/stepper:left-4 group-data-[orientation=vertical]/stepper:w-px"
              />
            )}
            {onStepChange ? (
              <button
                type="button"
                data-slot="stepper-trigger"
                disabled={step.disabled}
                aria-current={status === 'current' ? 'step' : undefined}
                className={cn(
                  bodyClassName,
                  'cursor-pointer transition-colors focus-visible:ring-3 focus-visible:ring-ring/30 disabled:cursor-not-allowed disabled:opacity-50 [&:not(:disabled):hover_[data-slot=stepper-title]]:underline',
                )}
                onClick={() => onStepChange(step.id)}
              >
                {content}
              </button>
            ) : (
              <div className={bodyClassName}>{content}</div>
            )}
          </li>
        )
      })}
    </ol>
  )
}

export { Stepper }
export type { StepperLabels, StepperStatus, StepperStep }
