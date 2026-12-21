import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { expect, within } from 'storybook/test'
import { formatDate, formatNumber, formatTime } from '@/lib/format'
import { WordingGuide } from './WordingGuide'

const meta = {
  title: 'Patterns/Wording',
  parameters: { layout: 'fullscreen' },
} satisfies Meta

export default meta
type Story = StoryObj

export const Guidelines: Story = {
  render: () => <WordingGuide />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByTestId('formatDate-ja')).toHaveTextContent(
      '2026/06/04',
    )
    await expect(canvas.getByTestId('formatDate-en')).toHaveTextContent(
      '4 June 2026',
    )
    await expect(canvas.getByTestId('formatDateRange-ja')).toHaveTextContent(
      '2026/06/04〜2026/07/01',
    )
    await expect(canvas.getByTestId('formatDateRange-en')).toHaveTextContent(
      '4 June 2026 to 1 July 2026',
    )
    await expect(canvas.getByTestId('formatNumber-en')).toHaveTextContent(
      '12,345',
    )
    await expect(canvas.getByTestId('formatTime-ja')).toHaveTextContent('17:30')
    await expect(canvas.getByTestId('formatTime-en')).toHaveTextContent(
      '5:30pm',
    )
  },
}

export const FormatEdges: Story = {
  render: () => <WordingGuide />,
  play: async () => {
    await expect(formatTime(0, 0)).toBe('midnight')
    await expect(formatTime(12, 0)).toBe('midday')
    await expect(formatTime(10, 0)).toBe('10am')
    await expect(formatTime(12, 15)).toBe('12:15pm')
    await expect(formatTime(9, 5, 'ja')).toBe('09:05')
    await expect(formatNumber(999)).toBe('999')
    await expect(formatNumber(1000, 'ja')).toBe('1,000')
    await expect(formatDate('2026-01-01T23:30:00+09:00', 'ja')).toBe(
      '2026/01/01',
    )
  },
}
