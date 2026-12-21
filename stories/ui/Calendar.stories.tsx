import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { a11yRules } from '../../.storybook/a11y'
import { expect, userEvent, waitFor, within } from 'storybook/test'
import type { DateRange } from 'react-day-picker'
import { ja } from 'react-day-picker/locale'
import { Calendar } from '@/components/ui/calendar'
import { CalendarGuide } from './guides/CalendarGuide'

const TODAY = new Date(2026, 11, 15)

const meta = {
  title: 'UI/Calendar',
  parameters: { layout: 'centered' },
} satisfies Meta

export default meta
type Story = StoryObj

export const Guidelines: Story = {
  parameters: {
    layout: 'fullscreen',
    a11y: {
      config: {
        rules: [...a11yRules, { id: 'landmark-unique', enabled: false }],
      },
    },
  },
  render: () => <CalendarGuide />,
}

function focusedDay() {
  return (document.activeElement?.closest('[role=gridcell]') as HTMLElement)
    ?.dataset.day
}

async function tabToGrid() {
  for (let step = 0; step < 4 && !focusedDay(); step += 1) {
    await userEvent.tab()
  }
}

function Single() {
  const [date, setDate] = useState<Date | undefined>(TODAY)
  return (
    <div className="flex flex-col items-center gap-2">
      <Calendar
        mode="single"
        selected={date}
        onSelect={setDate}
        today={TODAY}
        defaultMonth={TODAY}
        className="rounded-lg border"
      />
      <output data-testid="value" className="text-sm text-muted-foreground">
        {date ? date.toDateString() : 'None'}
      </output>
    </div>
  )
}

export const Default: Story = {
  render: () => <Single />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(
      canvas.getByRole('grid', { name: 'December 2026' }),
    ).toBeVisible()
    await tabToGrid()
    await expect(focusedDay()).toBe('2026-12-15')
    await userEvent.keyboard('{ArrowRight}')
    await waitFor(() => expect(focusedDay()).toBe('2026-12-16'))
    await userEvent.keyboard('{ArrowDown}')
    await waitFor(() => expect(focusedDay()).toBe('2026-12-23'))
    await userEvent.keyboard('{ArrowLeft}{ArrowUp}')
    await waitFor(() => expect(focusedDay()).toBe('2026-12-15'))
    await userEvent.keyboard('{PageDown}')
    await waitFor(() => expect(focusedDay()).toBe('2027-01-15'))
    await expect(
      canvas.getByRole('grid', { name: 'January 2027' }),
    ).toBeVisible()
    await userEvent.keyboard('{PageUp}{PageUp}')
    await waitFor(() => expect(focusedDay()).toBe('2026-11-15'))
    await userEvent.keyboard('{Enter}')
    await waitFor(() =>
      expect(canvas.getByTestId('value')).toHaveTextContent('Sun Nov 15 2026'),
    )
    await expect(
      canvasElement.querySelector('[data-day="2026-11-15"]'),
    ).toHaveAttribute('aria-selected', 'true')
  },
}

export const NavigationButtons: Story = {
  render: () => <Single />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const previous = canvas.getByRole('button', { name: /previous month/i })
    const next = canvas.getByRole('button', { name: /next month/i })
    await userEvent.tab()
    await expect(previous).toHaveFocus()
    await userEvent.tab()
    await expect(next).toHaveFocus()
    await userEvent.keyboard('{Enter}')
    await waitFor(() =>
      expect(canvas.getByRole('grid', { name: 'January 2027' })).toBeVisible(),
    )
    previous.focus()
    await userEvent.keyboard(' ')
    await waitFor(() =>
      expect(canvas.getByRole('grid', { name: 'December 2026' })).toBeVisible(),
    )
  },
}

function Range() {
  const [range, setRange] = useState<DateRange | undefined>({
    from: new Date(2026, 11, 8),
    to: new Date(2026, 11, 12),
  })
  return (
    <div className="flex flex-col items-center gap-2">
      <Calendar
        mode="range"
        selected={range}
        onSelect={setRange}
        today={TODAY}
        defaultMonth={TODAY}
        numberOfMonths={2}
        className="rounded-lg border"
      />
      <output data-testid="value" className="text-sm text-muted-foreground">
        {range?.from?.toDateString()} – {range?.to?.toDateString()}
      </output>
    </div>
  )
}

export const RangeSelection: Story = {
  render: () => <Range />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(
      canvasElement.querySelector('[data-day="2026-12-10"]'),
    ).toHaveAttribute('aria-selected', 'true')
    await expect(canvas.getAllByRole('grid')).toHaveLength(2)
    await tabToGrid()
    await expect(focusedDay()).toBe('2026-12-08')
    await userEvent.keyboard('{ArrowDown}{ArrowDown}{Enter}')
    await waitFor(() =>
      expect(canvas.getByTestId('value')).toHaveTextContent(
        'Tue Dec 08 2026 – Tue Dec 22 2026',
      ),
    )
    await expect(
      canvasElement.querySelector('[data-day="2026-12-18"]'),
    ).toHaveAttribute('aria-selected', 'true')
  },
}

function Japanese() {
  const [date, setDate] = useState<Date | undefined>(TODAY)
  return (
    <Calendar
      mode="single"
      locale={ja}
      selected={date}
      onSelect={setDate}
      today={TODAY}
      defaultMonth={TODAY}
      className="rounded-lg border"
    />
  )
}

export const JapaneseLocale: Story = {
  render: () => <Japanese />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByRole('grid', { name: '2026年12月' })).toBeVisible()
    await expect(canvas.getByRole('button', { name: '次の月へ' })).toBeVisible()
    await expect(canvas.getByRole('button', { name: '前の月へ' })).toBeVisible()
    await tabToGrid()
    await userEvent.keyboard('{End}')
    await waitFor(() => expect(focusedDay()).toBe('2026-12-19'))
    await userEvent.keyboard('{Home}')
    await waitFor(() => expect(focusedDay()).toBe('2026-12-13'))
    await userEvent.keyboard('{Shift>}{PageDown}{/Shift}')
    await waitFor(() => expect(focusedDay()).toBe('2027-12-13'))
  },
}

export const CustomLabels: Story = {
  render: () => (
    <Calendar
      mode="single"
      today={TODAY}
      defaultMonth={TODAY}
      labels={{ labelNext: () => 'Later', labelPrevious: () => 'Earlier' }}
      className="rounded-lg border"
    />
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByRole('button', { name: 'Later' })).toBeVisible()
    await expect(canvas.getByRole('button', { name: 'Earlier' })).toBeVisible()
  },
}

export const DisabledDays: Story = {
  render: () => (
    <Calendar
      mode="single"
      today={TODAY}
      defaultMonth={TODAY}
      disabled={{ dayOfWeek: [0, 6] }}
      className="rounded-lg border"
    />
  ),
  play: async ({ canvasElement }) => {
    const sunday = canvasElement.querySelector('[data-day="2026-12-20"] button')
    await expect(sunday).toBeDisabled()
    await expect(
      canvasElement.querySelector('[data-day="2026-12-21"] button'),
    ).toBeEnabled()
  },
}

export const WithDropdowns: Story = {
  render: () => (
    <Calendar
      mode="single"
      today={TODAY}
      defaultMonth={TODAY}
      captionLayout="dropdown"
      startMonth={new Date(2020, 0)}
      endMonth={new Date(2030, 11)}
      className="rounded-lg border"
    />
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const year = canvas.getByRole('combobox', { name: /year/i })
    await userEvent.selectOptions(year, '2028')
    await waitFor(() =>
      expect(canvas.getByRole('grid', { name: 'December 2028' })).toBeVisible(),
    )
  },
}
