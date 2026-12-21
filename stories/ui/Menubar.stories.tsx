import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { expect, fn, userEvent, waitFor, within } from 'storybook/test'
import {
  Menubar,
  MenubarCheckboxItem,
  MenubarContent,
  MenubarGroup,
  MenubarItem,
  MenubarLabel,
  MenubarMenu,
  MenubarRadioGroup,
  MenubarRadioItem,
  MenubarSeparator,
  MenubarShortcut,
  MenubarSub,
  MenubarSubContent,
  MenubarSubTrigger,
  MenubarTrigger,
} from '@/components/ui/menubar'
import { MenubarGuide } from './guides/MenubarGuide'

const meta = {
  title: 'UI/Menubar',
  component: Menubar,
  parameters: { layout: 'centered' },
} satisfies Meta<typeof Menubar>

export default meta
type Story = StoryObj<typeof meta>

export const Guidelines: Story = {
  parameters: { layout: 'fullscreen' },
  render: () => <MenubarGuide />,
}

const onAction = fn()

function EditorMenubar() {
  const [ruler, setRuler] = useState(true)
  const [zoom, setZoom] = useState('100')
  return (
    <Menubar aria-label="Editor">
      <MenubarMenu>
        <MenubarTrigger>File</MenubarTrigger>
        <MenubarContent>
          <MenubarItem onClick={() => onAction('new')}>
            New file
            <MenubarShortcut>⌘N</MenubarShortcut>
          </MenubarItem>
          <MenubarItem onClick={() => onAction('open')}>Open…</MenubarItem>
          <MenubarSub>
            <MenubarSubTrigger>Export as</MenubarSubTrigger>
            <MenubarSubContent>
              <MenubarItem onClick={() => onAction('pdf')}>PDF</MenubarItem>
              <MenubarItem onClick={() => onAction('png')}>PNG</MenubarItem>
            </MenubarSubContent>
          </MenubarSub>
          <MenubarSeparator />
          <MenubarItem disabled>Print</MenubarItem>
        </MenubarContent>
      </MenubarMenu>
      <MenubarMenu>
        <MenubarTrigger>Edit</MenubarTrigger>
        <MenubarContent>
          <MenubarItem onClick={() => onAction('undo')}>
            Undo
            <MenubarShortcut>⌘Z</MenubarShortcut>
          </MenubarItem>
          <MenubarItem onClick={() => onAction('redo')}>Redo</MenubarItem>
          <MenubarSeparator />
          <MenubarItem variant="destructive" onClick={() => onAction('clear')}>
            Clear page
          </MenubarItem>
        </MenubarContent>
      </MenubarMenu>
      <MenubarMenu>
        <MenubarTrigger>View</MenubarTrigger>
        <MenubarContent>
          <MenubarCheckboxItem checked={ruler} onCheckedChange={setRuler}>
            Show ruler
          </MenubarCheckboxItem>
          <MenubarSeparator />
          <MenubarGroup>
            <MenubarLabel>Zoom</MenubarLabel>
            <MenubarRadioGroup value={zoom} onValueChange={setZoom}>
              <MenubarRadioItem value="100">100%</MenubarRadioItem>
              <MenubarRadioItem value="200">200%</MenubarRadioItem>
            </MenubarRadioGroup>
          </MenubarGroup>
        </MenubarContent>
      </MenubarMenu>
    </Menubar>
  )
}

export const Default: Story = {
  render: () => <EditorMenubar />,
  play: async ({ canvasElement }) => {
    onAction.mockClear()
    const canvas = within(canvasElement)
    await expect(canvas.getByRole('menubar', { name: 'Editor' })).toBeVisible()
    const file = canvas.getByRole('menuitem', { name: 'File' })
    const edit = canvas.getByRole('menuitem', { name: 'Edit' })
    await userEvent.tab()
    await expect(file).toHaveFocus()
    await userEvent.keyboard('{ArrowRight}')
    await expect(edit).toHaveFocus()
    await userEvent.keyboard('{ArrowDown}')
    const body = within(document.body)
    const menu = await body.findByRole('menu')
    await waitFor(() => expect(menu).toBeVisible())
    await waitFor(() =>
      expect(
        within(menu).getByRole('menuitem', { name: /Undo/ }),
      ).toHaveFocus(),
    )
    await userEvent.keyboard('{ArrowDown}{Enter}')
    await expect(onAction).toHaveBeenCalledWith('redo')
    await waitFor(() =>
      expect(body.queryByRole('menu')).not.toBeInTheDocument(),
    )
  },
}

export const MoveBetweenMenus: Story = {
  render: () => <EditorMenubar />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const file = canvas.getByRole('menuitem', { name: 'File' })
    file.focus()
    await userEvent.keyboard('{Enter}')
    const body = within(document.body)
    await waitFor(() =>
      expect(body.getByRole('menuitem', { name: /New file/ })).toBeVisible(),
    )
    await userEvent.keyboard('{Escape}')
    await waitFor(() =>
      expect(body.queryByRole('menu')).not.toBeInTheDocument(),
    )
    await expect(file).toHaveFocus()
    await userEvent.keyboard('{ArrowLeft}')
    await expect(canvas.getByRole('menuitem', { name: 'View' })).toHaveFocus()
  },
}

export const CheckAndRadio: Story = {
  render: () => <EditorMenubar />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    canvas.getByRole('menuitem', { name: 'View' }).focus()
    await userEvent.keyboard('{ArrowDown}')
    const body = within(document.body)
    const ruler = await body.findByRole('menuitemcheckbox', {
      name: 'Show ruler',
    })
    await waitFor(() => expect(ruler).toHaveFocus())
    await expect(ruler).toHaveAttribute('aria-checked', 'true')
    await userEvent.keyboard('{Enter}')
    await waitFor(() => expect(ruler).toHaveAttribute('aria-checked', 'false'))
    const double = body.getByRole('menuitemradio', { name: '200%' })
    double.focus()
    await userEvent.keyboard('{Enter}')
    await waitFor(() => expect(double).toHaveAttribute('aria-checked', 'true'))
  },
}

export const Submenu: Story = {
  render: () => <EditorMenubar />,
  play: async ({ canvasElement }) => {
    onAction.mockClear()
    const canvas = within(canvasElement)
    canvas.getByRole('menuitem', { name: 'File' }).focus()
    await userEvent.keyboard('{ArrowDown}')
    const body = within(document.body)
    const exportAs = await body.findByRole('menuitem', { name: 'Export as' })
    exportAs.focus()
    await userEvent.keyboard('{ArrowRight}')
    await waitFor(() =>
      expect(body.getByRole('menuitem', { name: 'PDF' })).toHaveFocus(),
    )
    await userEvent.keyboard('{Enter}')
    await expect(onAction).toHaveBeenCalledWith('pdf')
  },
}
