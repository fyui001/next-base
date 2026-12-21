import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { expect, userEvent, waitFor, within } from 'storybook/test'
import DataTable, {
  type DataTableColumnDef,
} from '@/components/common/DataTable'
import { Badge } from '@/components/ui/badge'

interface DemoRow {
  id: string
  name: string
  email: string
  role: string
  status: string
  team: string
  location: string
  createdAt: string
}

const NAMES = [
  'Avery Adams',
  'Blair Brooks',
  'Casey Cole',
  'Devon Diaz',
  'Emery Ellis',
  'Finley Frost',
]
const TEAMS = ['Platform', 'Growth', 'Design', 'Data']
const LOCATIONS = ['Tokyo', 'Berlin', 'Austin', 'Lisbon']
const STATUSES = ['active', 'invited', 'suspended']

const rows: DemoRow[] = Array.from({ length: 30 }, (_, i) => {
  const name = NAMES[i % NAMES.length]
  const [first, last] = name.toLowerCase().split(' ')
  return {
    id: String(i + 1),
    name: `${name} ${i + 1}`,
    email: `${first}.${last}${i + 1}@example.com`,
    role: ['Admin', 'Editor', 'Viewer'][i % 3],
    status: STATUSES[i % STATUSES.length],
    team: TEAMS[i % TEAMS.length],
    location: LOCATIONS[i % LOCATIONS.length],
    createdAt: `2026-0${(i % 9) + 1}-15`,
  }
})

const columns: DataTableColumnDef<DemoRow>[] = [
  {
    accessorKey: 'name',
    header: 'Name',
    meta: { sticky: 'left', minWidthPx: 160, hideable: false },
  },
  { accessorKey: 'email', header: 'Email', meta: { minWidthPx: 240 } },
  {
    accessorKey: 'role',
    header: 'Role',
    meta: { minWidthPx: 120, sortingField: 'role' },
  },
  {
    accessorKey: 'status',
    header: 'Status',
    cell: ({ getValue }) => (
      <Badge variant="secondary">{String(getValue())}</Badge>
    ),
    meta: { minWidthPx: 130 },
  },
  { accessorKey: 'team', header: 'Team', meta: { minWidthPx: 140 } },
  { accessorKey: 'location', header: 'Location', meta: { minWidthPx: 160 } },
  { accessorKey: 'createdAt', header: 'Created', meta: { minWidthPx: 140 } },
]

const meta = {
  title: 'Common/DataTable',
  component: DataTable,
  parameters: { layout: 'centered' },
  args: { data: rows, columns },
  decorators: [
    (Story) => (
      <div className="flex h-110 w-190 max-w-full flex-col">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof DataTable<DemoRow>>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <DataTable
      title="Users"
      data={rows}
      columns={columns}
      trackBy="id"
      columnPicker
      storageKey="datatable-demo"
      pagination={{
        currentPage: 1,
        lastPage: 3,
        perPage: 20,
        total: rows.length,
      }}
      onPageChange={() => {}}
      onPageSizeChange={() => {}}
    />
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)

    const headerCell = canvas.getAllByRole('columnheader')[0]
    await expect(getComputedStyle(headerCell).position).toBe('sticky')

    const container = canvasElement.querySelector(
      '[data-slot="table-container"]',
    ) as HTMLElement
    await expect(container.scrollWidth).toBeGreaterThan(container.clientWidth)

    localStorage.removeItem('next-base-column-visibility-datatable-demo')
    await userEvent.click(canvas.getByRole('button', { name: 'Columns' }))
    const emailToggle = await within(document.body).findByRole(
      'menuitemcheckbox',
      { name: 'Email' },
    )
    await userEvent.click(emailToggle)
    await expect(
      canvas.queryByRole('columnheader', { name: 'Email' }),
    ).toBeNull()
    await waitFor(() =>
      expect(
        localStorage.getItem('next-base-column-visibility-datatable-demo'),
      ).toContain('email'),
    )
  },
}

async function skeletonAppearsAfterASecond(canvasElement: HTMLElement) {
  const canvas = within(canvasElement)
  const skeleton = (await canvas.findAllByTestId('datatable-cell-skeleton'))[0]
  await expect(getComputedStyle(skeleton).visibility).toBe('hidden')
  await waitFor(
    () => expect(getComputedStyle(skeleton).visibility).toBe('visible'),
    { timeout: 2000 },
  )
  await expect(canvas.getByRole('table')).toHaveAttribute('aria-busy', 'true')
  await expect(canvas.getByRole('status')).toHaveTextContent('Loading…')
}

export const LoadingKeepsTheRowsForASecond: Story = {
  args: { title: 'Members', data: rows.slice(0, 8), loading: true },
  play: async ({ canvasElement }) => {
    await expect(
      within(canvasElement).getByText('Avery Adams 1'),
    ).toBeInTheDocument()
    await skeletonAppearsAfterASecond(canvasElement)
  },
}

export const LoadingWithNoRowsYet: Story = {
  args: { title: 'Members', data: [], loading: true },
  play: async ({ canvasElement }) => {
    await expect(
      within(canvasElement).queryByTestId('datatable-empty'),
    ).toBeNull()
    await skeletonAppearsAfterASecond(canvasElement)
  },
}

export const EmptyText: Story = {
  args: { title: 'Members', data: [] },
  play: async ({ canvasElement }) => {
    await expect(
      within(canvasElement).getByTestId('datatable-empty'),
    ).toHaveTextContent('No data')
  },
}
