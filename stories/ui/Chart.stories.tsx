import { useId } from 'react'
import type { Meta, StoryObj } from '@storybook/nextjs'
import { expect, userEvent, waitFor, within } from 'storybook/test'
import {
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  XAxis,
  YAxis,
} from 'recharts'
import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from '@/components/ui/chart'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { ChartGuide } from './guides/ChartGuide'

const VISITS = [
  { month: 'Jan', desktop: 186, mobile: 80 },
  { month: 'Feb', desktop: 305, mobile: 200 },
  { month: 'Mar', desktop: 237, mobile: 120 },
  { month: 'Apr', desktop: 73, mobile: 190 },
  { month: 'May', desktop: 209, mobile: 130 },
  { month: 'Jun', desktop: 214, mobile: 140 },
]

const ONE_SERIES = {
  desktop: { label: 'Desktop', color: 'var(--chart-2)' },
} satisfies ChartConfig

const TWO_SERIES = {
  desktop: {
    label: 'Desktop',
    theme: { light: 'var(--chart-5)', dark: 'var(--chart-1)' },
  },
  mobile: { label: 'Mobile', color: 'var(--chart-2)' },
} satisfies ChartConfig

const meta = {
  title: 'UI/Chart',
  parameters: { layout: 'centered' },
} satisfies Meta

export default meta
type Story = StoryObj

export const Guidelines: Story = {
  parameters: { layout: 'fullscreen' },
  render: () => <ChartGuide />,
}

function DataTable({ keys }: { keys: ('desktop' | 'mobile')[] }) {
  return (
    <details className="text-sm">
      <summary className="cursor-pointer text-muted-foreground">
        Show the numbers
      </summary>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead scope="col">Month</TableHead>
            {keys.map((key) => (
              <TableHead key={key} scope="col" className="text-right">
                {TWO_SERIES[key].label}
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {VISITS.map((row) => (
            <TableRow key={row.month}>
              <TableHead scope="row">{row.month}</TableHead>
              {keys.map((key) => (
                <TableCell key={key} className="text-right tabular-nums">
                  {row[key]}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </details>
  )
}

function Figure({
  caption,
  children,
}: {
  caption: string
  children: React.ReactNode
}) {
  const id = useId()
  return (
    <figure aria-labelledby={id} className="flex w-80 flex-col gap-3 sm:w-xl">
      <figcaption id={id} className="text-sm font-medium">
        {caption}
      </figcaption>
      {children}
    </figure>
  )
}

function VisitsBar() {
  return (
    <Figure caption="Desktop visits peaked in February at 305.">
      <ChartContainer config={ONE_SERIES} className="aspect-auto h-64 w-full">
        <BarChart data={VISITS} margin={{ left: 0, right: 0 }}>
          <CartesianGrid vertical={false} />
          <XAxis dataKey="month" tickLine={false} axisLine={false} />
          <YAxis tickLine={false} axisLine={false} width={32} />
          <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
          <Bar
            dataKey="desktop"
            fill="var(--color-desktop)"
            radius={[4, 4, 0, 0]}
          />
        </BarChart>
      </ChartContainer>
      <DataTable keys={['desktop']} />
    </Figure>
  )
}

export const BarChartStory: Story = {
  name: 'Bar chart',
  render: () => <VisitsBar />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(
      canvas.getByRole('figure', {
        name: 'Desktop visits peaked in February at 305.',
      }),
    ).toBeVisible()
    await waitFor(() =>
      expect(
        canvasElement.querySelectorAll('.recharts-bar-rectangle'),
      ).toHaveLength(6),
    )
    const surface = canvas.getByRole('application')
    await userEvent.tab()
    await expect(surface).toHaveFocus()
    await userEvent.keyboard('{ArrowRight}')
    await waitFor(() =>
      expect(
        canvasElement.querySelector('.recharts-tooltip-wrapper'),
      ).toHaveTextContent('Feb'),
    )
    await userEvent.keyboard('{ArrowRight}')
    await waitFor(() =>
      expect(
        canvasElement.querySelector('.recharts-tooltip-wrapper'),
      ).toHaveTextContent('Mar'),
    )
    await userEvent.tab()
    const summary = canvas.getByText('Show the numbers')
    await expect(summary).toHaveFocus()
    await userEvent.click(summary)
    await waitFor(() =>
      expect(canvas.getByRole('rowheader', { name: 'Feb' })).toBeVisible(),
    )
    await expect(canvas.getByRole('cell', { name: '305' })).toBeVisible()
  },
}

function VisitsLine() {
  return (
    <Figure caption="Mobile passed desktop only in April.">
      <ChartContainer config={TWO_SERIES} className="aspect-auto h-64 w-full">
        <LineChart data={VISITS} margin={{ left: 0, right: 8 }}>
          <CartesianGrid vertical={false} />
          <XAxis
            dataKey="month"
            tickLine={false}
            axisLine={false}
            padding={{ left: 16, right: 16 }}
          />
          <YAxis tickLine={false} axisLine={false} width={32} />
          <ChartTooltip content={<ChartTooltipContent indicator="line" />} />
          <ChartLegend content={<ChartLegendContent />} />
          <Line
            dataKey="desktop"
            type="monotone"
            stroke="var(--color-desktop)"
            strokeWidth={2}
            dot={{ r: 4, fill: 'var(--color-desktop)' }}
          />
          <Line
            dataKey="mobile"
            type="monotone"
            stroke="var(--color-mobile)"
            strokeWidth={2}
            strokeDasharray="6 4"
            dot={{ r: 4, fill: 'var(--color-mobile)' }}
          />
        </LineChart>
      </ChartContainer>
      <DataTable keys={['desktop', 'mobile']} />
    </Figure>
  )
}

export const LineChartStory: Story = {
  name: 'Line chart',
  render: () => <VisitsLine />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(
      canvas.getByRole('figure', {
        name: 'Mobile passed desktop only in April.',
      }),
    ).toBeVisible()
    await waitFor(() =>
      expect(canvasElement.querySelectorAll('.recharts-line')).toHaveLength(2),
    )
    const legend = within(
      canvasElement.querySelector<HTMLElement>('.recharts-legend-wrapper')!,
    )
    await expect(legend.getByText('Desktop')).toBeVisible()
    await expect(legend.getByText('Mobile')).toBeVisible()
    await userEvent.tab()
    await expect(canvas.getByRole('application')).toHaveFocus()
    await userEvent.keyboard('{ArrowRight}{ArrowRight}{ArrowRight}')
    await waitFor(() => {
      const tooltip = canvasElement.querySelector('.recharts-tooltip-wrapper')
      expect(tooltip).toHaveTextContent('Apr')
      expect(tooltip).toHaveTextContent('190')
    })
  },
}

function StackedBar() {
  return (
    <Figure caption="Visits by device, January to June.">
      <ChartContainer config={TWO_SERIES} className="aspect-auto h-64 w-full">
        <BarChart data={VISITS} margin={{ left: 0, right: 0 }}>
          <CartesianGrid vertical={false} />
          <XAxis dataKey="month" tickLine={false} axisLine={false} />
          <YAxis tickLine={false} axisLine={false} width={32} />
          <ChartTooltip content={<ChartTooltipContent />} />
          <ChartLegend content={<ChartLegendContent />} />
          <Bar
            dataKey="desktop"
            stackId="device"
            fill="var(--color-desktop)"
            stroke="var(--background)"
            strokeWidth={2}
          />
          <Bar
            dataKey="mobile"
            stackId="device"
            fill="var(--color-mobile)"
            stroke="var(--background)"
            strokeWidth={2}
            radius={[4, 4, 0, 0]}
          />
        </BarChart>
      </ChartContainer>
      <DataTable keys={['desktop', 'mobile']} />
    </Figure>
  )
}

export const Stacked: Story = {
  render: () => <StackedBar />,
  play: async ({ canvasElement }) => {
    await waitFor(() =>
      expect(
        canvasElement.querySelectorAll('.recharts-bar-rectangle'),
      ).toHaveLength(12),
    )
    await expect(
      within(canvasElement).getByRole('figure', {
        name: 'Visits by device, January to June.',
      }),
    ).toBeVisible()
  },
}
