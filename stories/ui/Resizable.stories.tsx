import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { expect, userEvent, waitFor, within } from 'storybook/test'
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from '@/components/ui/resizable'
import { ResizableGuide } from './guides/ResizableGuide'

const meta = {
  title: 'UI/Resizable',
  component: ResizablePanelGroup,
  parameters: { layout: 'centered' },
} satisfies Meta<typeof ResizablePanelGroup>

export default meta
type Story = StoryObj<typeof meta>

export const Guidelines: Story = {
  parameters: { layout: 'fullscreen' },
  render: () => <ResizableGuide />,
}

function Pane({ children }: { children: string }) {
  return (
    <div className="flex h-full items-center justify-center p-4 text-sm font-medium">
      {children}
    </div>
  )
}

export const Horizontal: Story = {
  render: () => (
    <ResizablePanelGroup
      orientation="horizontal"
      className="h-48 w-80 rounded-lg border sm:w-md"
    >
      <ResizablePanel defaultSize="50" minSize="20">
        <Pane>Folders</Pane>
      </ResizablePanel>
      <ResizableHandle aria-label="Resize folders" />
      <ResizablePanel defaultSize="50" minSize="20">
        <Pane>Messages</Pane>
      </ResizablePanel>
    </ResizablePanelGroup>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const handle = canvas.getByRole('separator', { name: 'Resize folders' })
    await waitFor(() => expect(handle).toHaveAttribute('aria-valuenow', '50'))
    await userEvent.tab()
    await expect(handle).toHaveFocus()
    await userEvent.keyboard('{ArrowLeft}')
    await waitFor(() =>
      expect(Number(handle.getAttribute('aria-valuenow'))).toBeLessThan(50),
    )
    await userEvent.keyboard('{Home}')
    await waitFor(() => expect(handle).toHaveAttribute('aria-valuenow', '20'))
    await userEvent.keyboard('{End}')
    await waitFor(() => expect(handle).toHaveAttribute('aria-valuenow', '80'))
  },
}

export const Vertical: Story = {
  render: () => (
    <ResizablePanelGroup
      orientation="vertical"
      className="h-72 w-72 rounded-lg border"
    >
      <ResizablePanel defaultSize="30">
        <Pane>Editor</Pane>
      </ResizablePanel>
      <ResizableHandle withHandle aria-label="Resize editor" />
      <ResizablePanel defaultSize="70">
        <Pane>Preview</Pane>
      </ResizablePanel>
    </ResizablePanelGroup>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const handle = canvas.getByRole('separator', { name: 'Resize editor' })
    await expect(handle).toHaveAttribute('aria-orientation', 'horizontal')
    await waitFor(() => expect(handle).toHaveAttribute('aria-valuenow', '30'))
    handle.focus()
    await userEvent.keyboard('{ArrowDown}')
    await waitFor(() =>
      expect(Number(handle.getAttribute('aria-valuenow'))).toBeGreaterThan(30),
    )
  },
}

export const WithHandle: Story = {
  render: () => (
    <ResizablePanelGroup
      orientation="horizontal"
      className="h-56 w-80 rounded-lg border sm:w-lg"
    >
      <ResizablePanel defaultSize="25" minSize="15">
        <Pane>Sidebar</Pane>
      </ResizablePanel>
      <ResizableHandle withHandle aria-label="Resize sidebar" />
      <ResizablePanel defaultSize="75">
        <ResizablePanelGroup orientation="vertical">
          <ResizablePanel defaultSize="60">
            <Pane>Content</Pane>
          </ResizablePanel>
          <ResizableHandle withHandle aria-label="Resize content" />
          <ResizablePanel defaultSize="40">
            <Pane>Console</Pane>
          </ResizablePanel>
        </ResizablePanelGroup>
      </ResizablePanel>
    </ResizablePanelGroup>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const outer = canvas.getByRole('separator', { name: 'Resize sidebar' })
    const inner = canvas.getByRole('separator', { name: 'Resize content' })
    await userEvent.tab()
    await expect(outer).toHaveFocus()
    await userEvent.tab()
    await expect(inner).toHaveFocus()
    await waitFor(() => expect(inner).toHaveAttribute('aria-valuenow', '60'))
    await userEvent.keyboard('{ArrowUp}')
    await waitFor(() =>
      expect(Number(inner.getAttribute('aria-valuenow'))).toBeLessThan(60),
    )
  },
}

export const Collapsible: Story = {
  render: () => (
    <ResizablePanelGroup
      orientation="horizontal"
      className="h-48 w-80 rounded-lg border sm:w-md"
    >
      <ResizablePanel defaultSize="30" minSize="20" collapsible>
        <Pane>Filters</Pane>
      </ResizablePanel>
      <ResizableHandle withHandle aria-label="Resize filters" />
      <ResizablePanel defaultSize="70">
        <Pane>Results</Pane>
      </ResizablePanel>
    </ResizablePanelGroup>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const handle = canvas.getByRole('separator', { name: 'Resize filters' })
    await waitFor(() => expect(handle).toHaveAttribute('aria-valuenow', '30'))
    handle.focus()
    await userEvent.keyboard('{Enter}')
    await waitFor(() => expect(handle).toHaveAttribute('aria-valuenow', '0'))
    await userEvent.keyboard('{Enter}')
    await waitFor(() => expect(handle).toHaveAttribute('aria-valuenow', '30'))
  },
}
