import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { expect, fn, userEvent, waitFor, within } from 'storybook/test'
import {
  ContextMenu,
  ContextMenuCheckboxItem,
  ContextMenuContent,
  ContextMenuGroup,
  ContextMenuItem,
  ContextMenuLabel,
  ContextMenuRadioGroup,
  ContextMenuRadioItem,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuSub,
  ContextMenuSubContent,
  ContextMenuSubTrigger,
  ContextMenuTrigger,
} from '@/components/ui/context-menu'
import { ContextMenuGuide } from './guides/ContextMenuGuide'

const meta = {
  title: 'UI/ContextMenu',
  component: ContextMenu,
  parameters: { layout: 'centered' },
} satisfies Meta<typeof ContextMenu>

export default meta
type Story = StoryObj<typeof meta>

export const Guidelines: Story = {
  parameters: { layout: 'fullscreen' },
  render: () => <ContextMenuGuide />,
}

const onAction = fn()

function FileArea() {
  const [showHidden, setShowHidden] = useState(false)
  const [sort, setSort] = useState('name')
  return (
    <ContextMenu>
      <ContextMenuTrigger
        tabIndex={0}
        aria-label="report.pdf"
        className="flex h-36 w-64 items-center justify-center rounded-xl border border-dashed text-sm text-muted-foreground focus-visible:ring-3 focus-visible:ring-ring/30 focus-visible:outline-1 sm:w-80"
      >
        Right-click report.pdf
      </ContextMenuTrigger>
      <ContextMenuContent className="w-56">
        <ContextMenuItem onClick={() => onAction('open')}>
          Open
          <ContextMenuShortcut>⌘O</ContextMenuShortcut>
        </ContextMenuItem>
        <ContextMenuItem onClick={() => onAction('rename')}>
          Rename
        </ContextMenuItem>
        <ContextMenuItem disabled>Share</ContextMenuItem>
        <ContextMenuSub>
          <ContextMenuSubTrigger>Move to</ContextMenuSubTrigger>
          <ContextMenuSubContent className="w-40">
            <ContextMenuItem onClick={() => onAction('documents')}>
              Documents
            </ContextMenuItem>
            <ContextMenuItem onClick={() => onAction('archive')}>
              Archive
            </ContextMenuItem>
          </ContextMenuSubContent>
        </ContextMenuSub>
        <ContextMenuSeparator />
        <ContextMenuCheckboxItem
          checked={showHidden}
          onCheckedChange={setShowHidden}
        >
          Show hidden files
        </ContextMenuCheckboxItem>
        <ContextMenuSeparator />
        <ContextMenuGroup>
          <ContextMenuLabel>Sort by</ContextMenuLabel>
          <ContextMenuRadioGroup value={sort} onValueChange={setSort}>
            <ContextMenuRadioItem value="name">Name</ContextMenuRadioItem>
            <ContextMenuRadioItem value="date">Date</ContextMenuRadioItem>
          </ContextMenuRadioGroup>
        </ContextMenuGroup>
        <ContextMenuSeparator />
        <ContextMenuItem
          variant="destructive"
          onClick={() => onAction('delete')}
        >
          Delete
          <ContextMenuShortcut>⌫</ContextMenuShortcut>
        </ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  )
}

async function openMenu(canvasElement: HTMLElement) {
  const trigger = within(canvasElement).getByLabelText('report.pdf')
  await userEvent.tab()
  await expect(trigger).toHaveFocus()
  await userEvent.pointer({ keys: '[MouseRight]', target: trigger })
  const menu = await within(document.body).findByRole('menu')
  await waitFor(() => expect(menu).toBeVisible())
  return { trigger, menu }
}

export const Default: Story = {
  render: () => <FileArea />,
  play: async ({ canvasElement }) => {
    onAction.mockClear()
    const { menu } = await openMenu(canvasElement)
    const m = within(menu)
    await expect(m.getByRole('menuitem', { name: 'Share' })).toHaveAttribute(
      'aria-disabled',
      'true',
    )
    await userEvent.keyboard('{ArrowDown}')
    await waitFor(() =>
      expect(m.getByRole('menuitem', { name: /Open/ })).toHaveFocus(),
    )
    await userEvent.keyboard('{ArrowDown}')
    await waitFor(() =>
      expect(m.getByRole('menuitem', { name: 'Rename' })).toHaveFocus(),
    )
    await userEvent.keyboard('{Enter}')
    await expect(onAction).toHaveBeenCalledWith('rename')
    await waitFor(() =>
      expect(within(document.body).queryByRole('menu')).not.toBeInTheDocument(),
    )
  },
}

export const Submenu: Story = {
  render: () => <FileArea />,
  play: async ({ canvasElement }) => {
    onAction.mockClear()
    const { menu } = await openMenu(canvasElement)
    const subTrigger = within(menu).getByRole('menuitem', { name: 'Move to' })
    subTrigger.focus()
    await userEvent.keyboard('{ArrowRight}')
    const body = within(document.body)
    await waitFor(() => expect(body.getAllByRole('menu')).toHaveLength(2))
    await waitFor(() =>
      expect(body.getByRole('menuitem', { name: 'Documents' })).toHaveFocus(),
    )
    await userEvent.keyboard('{ArrowLeft}')
    await waitFor(() => expect(subTrigger).toHaveFocus())
    await userEvent.keyboard('{ArrowRight}')
    await waitFor(() =>
      expect(body.getByRole('menuitem', { name: 'Documents' })).toHaveFocus(),
    )
    await userEvent.keyboard('{ArrowDown}{Enter}')
    await expect(onAction).toHaveBeenCalledWith('archive')
  },
}

export const CheckAndRadio: Story = {
  render: () => <FileArea />,
  play: async ({ canvasElement }) => {
    const { menu } = await openMenu(canvasElement)
    const m = within(menu)
    const hidden = m.getByRole('menuitemcheckbox', {
      name: 'Show hidden files',
    })
    await expect(hidden).toHaveAttribute('aria-checked', 'false')
    hidden.focus()
    await userEvent.keyboard('{Enter}')
    await waitFor(() => expect(hidden).toHaveAttribute('aria-checked', 'true'))
    const date = m.getByRole('menuitemradio', { name: 'Date' })
    date.focus()
    await userEvent.keyboard(' ')
    await waitFor(() => expect(date).toHaveAttribute('aria-checked', 'true'))
    await expect(
      m.getByRole('menuitemradio', { name: 'Name' }),
    ).toHaveAttribute('aria-checked', 'false')
  },
}

export const Escape: Story = {
  render: () => <FileArea />,
  play: async ({ canvasElement }) => {
    await openMenu(canvasElement)
    await userEvent.keyboard('{Escape}')
    await waitFor(() =>
      expect(within(document.body).queryByRole('menu')).not.toBeInTheDocument(),
    )
  },
}
