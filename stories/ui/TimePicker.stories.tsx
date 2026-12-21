import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { expect, fn, userEvent, within } from 'storybook/test'
import { Label } from '@/components/ui/label'
import { TimePicker } from '@/components/ui/time-picker'
import { TimePickerGuide } from './guides/TimePickerGuide'

const meta = {
  title: 'UI/TimePicker',
  component: TimePicker,
  parameters: { layout: 'centered' },
} satisfies Meta<typeof TimePicker>

export default meta
type Story = StoryObj<typeof meta>

export const Guidelines: Story = {
  parameters: { layout: 'fullscreen' },
  render: () => <TimePickerGuide />,
}

function Controlled({
  initial,
  minuteStep,
  onValueChange,
}: {
  initial: string
  minuteStep?: number
  onValueChange?: (value: string) => void
}) {
  const [value, setValue] = useState(initial)
  return (
    <div className="grid gap-2">
      <Label id="start-label">Start time</Label>
      <TimePicker
        aria-labelledby="start-label"
        value={value}
        minuteStep={minuteStep}
        onValueChange={(next) => {
          setValue(next)
          onValueChange?.(next)
        }}
      />
      <output data-testid="value">{value || '(empty)'}</output>
    </div>
  )
}

export const Default: Story = {
  args: { onValueChange: fn() },
  render: (args) => (
    <Controlled initial="09:30" onValueChange={args.onValueChange} />
  ),
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement)
    const group = canvas.getByRole('group', { name: 'Start time' })
    const hours = within(group).getByRole('spinbutton', { name: 'Hours' })
    const minutes = within(group).getByRole('spinbutton', { name: 'Minutes' })
    await expect(hours).toHaveAttribute('aria-valuenow', '9')
    await expect(hours).toHaveAttribute('aria-valuemax', '23')
    await expect(minutes).toHaveAttribute('aria-valuemax', '59')

    await userEvent.tab()
    await expect(hours).toHaveFocus()
    await userEvent.keyboard('{ArrowUp}')
    await expect(args.onValueChange).toHaveBeenLastCalledWith('10:30')
    await userEvent.keyboard('{ArrowRight}')
    await expect(minutes).toHaveFocus()
    await userEvent.keyboard('{ArrowDown}')
    await expect(args.onValueChange).toHaveBeenLastCalledWith('10:29')
    await userEvent.keyboard('{ArrowLeft}')
    await expect(hours).toHaveFocus()

    await userEvent.keyboard('1')
    await userEvent.keyboard('4')
    await expect(minutes).toHaveFocus()
    await userEvent.keyboard('05')
    await expect(args.onValueChange).toHaveBeenLastCalledWith('14:05')
    await expect(canvas.getByTestId('value')).toHaveTextContent('14:05')

    await userEvent.tab({ shift: true })
    await expect(hours).toHaveFocus()
    await userEvent.keyboard('7')
    await expect(minutes).toHaveFocus()
    await expect(hours).toHaveAttribute('aria-valuetext', '07')
  },
}

export const Wrapping: Story = {
  args: { onValueChange: fn() },
  render: (args) => (
    <Controlled initial="23:59" onValueChange={args.onValueChange} />
  ),
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement)
    const hours = canvas.getByRole('spinbutton', { name: 'Hours' })
    const minutes = canvas.getByRole('spinbutton', { name: 'Minutes' })
    hours.focus()
    await userEvent.keyboard('{ArrowUp}')
    await expect(args.onValueChange).toHaveBeenLastCalledWith('00:59')
    minutes.focus()
    await userEvent.keyboard('{ArrowUp}')
    await expect(args.onValueChange).toHaveBeenLastCalledWith('00:00')
    await userEvent.keyboard('{End}')
    await expect(args.onValueChange).toHaveBeenLastCalledWith('00:59')
    await userEvent.keyboard('{Home}')
    await expect(args.onValueChange).toHaveBeenLastCalledWith('00:00')
  },
}

export const MinuteStep: Story = {
  args: { onValueChange: fn() },
  render: (args) => (
    <Controlled
      initial="10:07"
      minuteStep={15}
      onValueChange={args.onValueChange}
    />
  ),
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement)
    const minutes = canvas.getByRole('spinbutton', { name: 'Minutes' })
    minutes.focus()
    await userEvent.keyboard('{ArrowUp}')
    await expect(args.onValueChange).toHaveBeenLastCalledWith('10:15')
    await userEvent.keyboard('{ArrowUp}{ArrowUp}{ArrowUp}')
    await expect(args.onValueChange).toHaveBeenLastCalledWith('10:00')
    await userEvent.keyboard('{ArrowDown}')
    await expect(args.onValueChange).toHaveBeenLastCalledWith('10:45')
  },
}

export const Empty: Story = {
  args: { onValueChange: fn() },
  render: (args) => (
    <Controlled initial="" onValueChange={args.onValueChange} />
  ),
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement)
    const hours = canvas.getByRole('spinbutton', { name: 'Hours' })
    const minutes = canvas.getByRole('spinbutton', { name: 'Minutes' })
    await expect(hours).toHaveAttribute('aria-valuetext', 'Empty')
    await expect(hours).not.toHaveAttribute('aria-valuenow')

    hours.focus()
    await userEvent.keyboard('8')
    await expect(args.onValueChange).not.toHaveBeenCalled()
    await expect(minutes).toHaveFocus()
    await userEvent.keyboard('{ArrowUp}')
    await expect(args.onValueChange).toHaveBeenLastCalledWith('08:00')
    await userEvent.keyboard('{Backspace}')
    await expect(args.onValueChange).toHaveBeenLastCalledWith('')
    await expect(minutes).toHaveAttribute('aria-valuetext', 'Empty')
  },
}

export const Japanese: Story = {
  render: () => (
    <div className="grid gap-2">
      <Label id="ja-time">開始時刻</Label>
      <TimePicker
        aria-labelledby="ja-time"
        defaultValue="18:00"
        labels={{ hour: '時', minute: '分', empty: '未入力' }}
      />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(
      canvas.getByRole('spinbutton', { name: '時' }),
    ).toHaveAttribute('aria-valuetext', '18')
    await expect(
      canvas.getByRole('spinbutton', { name: '分' }),
    ).toBeInTheDocument()
  },
}

export const Disabled: Story = {
  render: () => (
    <TimePicker aria-label="Start time" defaultValue="09:00" disabled />
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const hours = canvas.getByRole('spinbutton', { name: 'Hours' })
    await expect(hours).toHaveAttribute('aria-disabled', 'true')
    await expect(hours).toHaveAttribute('tabindex', '-1')
  },
}

export const Invalid: Story = {
  render: () => (
    <div className="grid gap-2">
      <TimePicker
        aria-label="End time"
        defaultValue="08:00"
        aria-invalid
        aria-describedby="end-error"
      />
      <p id="end-error" className="text-sm text-destructive">
        End time must be after the start time.
      </p>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const group = canvas.getByRole('group', { name: 'End time' })
    await expect(group).toHaveAccessibleDescription(
      'End time must be after the start time.',
    )
    await expect(
      within(group).getByRole('spinbutton', { name: 'Hours' }),
    ).toHaveAttribute('aria-invalid', 'true')
  },
}
