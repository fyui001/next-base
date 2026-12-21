import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { expect, fn, userEvent, within } from 'storybook/test'
import { FileIcon, FolderIcon } from 'lucide-react'
import { Tree, type TreeNode } from '@/components/ui/tree'
import { TreeGuide } from './guides/TreeGuide'

const meta = {
  title: 'UI/Tree',
  component: Tree,
  parameters: { layout: 'centered' },
} satisfies Meta<typeof Tree>

export default meta
type Story = StoryObj<typeof meta>

const DATA: TreeNode[] = [
  {
    id: 'app',
    label: 'app',
    icon: <FolderIcon />,
    children: [
      { id: 'layout', label: 'layout.tsx', icon: <FileIcon /> },
      { id: 'page', label: 'page.tsx', icon: <FileIcon /> },
      {
        id: 'users',
        label: 'users',
        icon: <FolderIcon />,
        children: [{ id: 'users-page', label: 'page.tsx', icon: <FileIcon /> }],
      },
    ],
  },
  {
    id: 'components',
    label: 'components',
    icon: <FolderIcon />,
    children: [
      { id: 'button', label: 'button.tsx', icon: <FileIcon /> },
      { id: 'tree', label: 'tree.tsx', icon: <FileIcon /> },
    ],
  },
  { id: 'readme', label: 'README.md', icon: <FileIcon /> },
]

export const Guidelines: Story = {
  args: { data: DATA },
  parameters: { layout: 'fullscreen' },
  render: () => <TreeGuide />,
}

function Controlled({
  onSelectedChange,
  onExpandedChange,
}: {
  onSelectedChange?: (id: string) => void
  onExpandedChange?: (ids: string[]) => void
}) {
  const [expanded, setExpanded] = useState<string[]>([])
  const [selected, setSelected] = useState<string | null>(null)
  return (
    <Tree
      aria-label="Files"
      data={DATA}
      expanded={expanded}
      onExpandedChange={(ids) => {
        setExpanded(ids)
        onExpandedChange?.(ids)
      }}
      selected={selected}
      onSelectedChange={(id) => {
        setSelected(id)
        onSelectedChange?.(id)
      }}
      className="w-64"
    />
  )
}

export const Default: Story = {
  args: { data: DATA, onSelectedChange: fn(), onExpandedChange: fn() },
  render: (args) => (
    <Controlled
      onSelectedChange={args.onSelectedChange}
      onExpandedChange={args.onExpandedChange}
    />
  ),
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement)
    const tree = canvas.getByRole('tree', { name: 'Files' })
    const app = canvas.getByRole('treeitem', { name: 'app' })
    await expect(app).toHaveAttribute('aria-expanded', 'false')
    await expect(app).toHaveAttribute('aria-level', '1')
    await expect(
      within(tree)
        .getAllByRole('treeitem')
        .filter((item) => item.tabIndex === 0),
    ).toHaveLength(1)

    await userEvent.tab()
    await expect(app).toHaveFocus()
    await userEvent.keyboard('{ArrowRight}')
    await expect(app).toHaveAttribute('aria-expanded', 'true')
    await expect(args.onExpandedChange).toHaveBeenLastCalledWith(['app'])
    await expect(app).toHaveFocus()

    await userEvent.keyboard('{ArrowRight}')
    const layout = canvas.getByRole('treeitem', { name: 'layout.tsx' })
    await expect(layout).toHaveFocus()
    await expect(layout).toHaveAttribute('aria-level', '2')

    await userEvent.keyboard('{ArrowDown}{ArrowDown}')
    const users = canvas.getByRole('treeitem', { name: 'users' })
    await expect(users).toHaveFocus()
    await userEvent.keyboard('{ArrowRight}{ArrowRight}')
    const usersPage = within(users).getByRole('treeitem', { name: 'page.tsx' })
    await expect(usersPage).toHaveFocus()
    await expect(usersPage).toHaveAttribute('aria-level', '3')

    await userEvent.keyboard('{Enter}')
    await expect(args.onSelectedChange).toHaveBeenLastCalledWith('users-page')
    await expect(usersPage).toHaveAttribute('aria-selected', 'true')

    await userEvent.keyboard('{ArrowLeft}')
    await expect(users).toHaveFocus()
    await userEvent.keyboard('{ArrowLeft}')
    await expect(users).toHaveAttribute('aria-expanded', 'false')

    await userEvent.keyboard('{End}')
    const readme = canvas.getByRole('treeitem', { name: 'README.md' })
    await expect(readme).toHaveFocus()
    await userEvent.keyboard(' ')
    await expect(readme).toHaveAttribute('aria-selected', 'true')
    await expect(
      within(tree)
        .getAllByRole('treeitem')
        .filter((item) => item.getAttribute('aria-selected') === 'true'),
    ).toEqual([readme])

    await userEvent.keyboard('{Home}')
    await expect(app).toHaveFocus()
    await userEvent.keyboard('{ArrowUp}')
    await expect(app).toHaveFocus()

    await userEvent.tab()
    await expect(tree).not.toContainElement(
      document.activeElement as HTMLElement,
    )
    await userEvent.tab({ shift: true })
    await expect(app).toHaveFocus()
  },
}

export const Expanded: Story = {
  args: {
    data: DATA,
    defaultExpanded: ['app', 'components'],
    defaultSelected: 'tree',
    'aria-label': 'Files',
    className: 'w-64',
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const selected = canvas.getByRole('treeitem', { name: 'tree.tsx' })
    await expect(selected).toHaveAttribute('aria-selected', 'true')
    await expect(selected).toHaveAttribute('tabindex', '0')
    await userEvent.tab()
    await expect(selected).toHaveFocus()
    await userEvent.keyboard('{ArrowLeft}')
    await expect(
      canvas.getByRole('treeitem', { name: 'components' }),
    ).toHaveFocus()
  },
}

export const WithoutIcons: Story = {
  args: {
    'aria-label': 'Departments',
    data: [
      {
        id: 'sales',
        label: 'Sales',
        children: [
          { id: 'east', label: 'East region' },
          { id: 'west', label: 'West region' },
        ],
      },
      { id: 'support', label: 'Customer support' },
    ],
    defaultExpanded: ['sales'],
    className: 'w-64',
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const group = canvas.getByRole('group')
    await expect(within(group).getAllByRole('treeitem')).toHaveLength(2)
    await expect(
      canvas.getByRole('treeitem', { name: 'East region' }),
    ).toHaveAttribute('aria-posinset', '1')
    await expect(
      canvas.getByRole('treeitem', { name: 'East region' }),
    ).toHaveAttribute('aria-setsize', '2')
  },
}

export const LongLabels: Story = {
  args: {
    'aria-label': 'Documents',
    data: [
      {
        id: 'contracts',
        label: 'Contracts and agreements signed with partners in 2026',
        children: [
          {
            id: 'contract',
            label: 'Master services agreement with the logistics partner.pdf',
          },
        ],
      },
    ],
    defaultExpanded: ['contracts'],
    className: 'w-56',
  },
  play: async ({ canvasElement }) => {
    const tree = within(canvasElement).getByRole('tree')
    await expect(tree.scrollWidth).toBeLessThanOrEqual(tree.clientWidth)
  },
}
