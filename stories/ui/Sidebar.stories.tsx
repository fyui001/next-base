import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { expect, userEvent, waitFor, within } from 'storybook/test'
import {
  FileText,
  Home,
  Inbox,
  Settings,
  Users,
  type LucideIcon,
} from 'lucide-react'
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarRail,
  SidebarTrigger,
} from '@/components/ui/sidebar'
import { SidebarGuide } from './guides/SidebarGuide'

const meta = {
  title: 'UI/Sidebar',
  parameters: { layout: 'fullscreen' },
} satisfies Meta

export default meta
type Story = StoryObj

export const Guidelines: Story = {
  render: () => <SidebarGuide />,
}

const ITEMS: { title: string; icon: LucideIcon; badge?: string }[] = [
  { title: 'Home', icon: Home },
  { title: 'Inbox', icon: Inbox, badge: '12' },
  { title: 'Documents', icon: FileText },
  { title: 'Team', icon: Users },
]

function Workspace({
  collapsible = 'offcanvas',
  defaultOpen = true,
  variant = 'sidebar',
}: {
  collapsible?: 'offcanvas' | 'icon' | 'none'
  defaultOpen?: boolean
  variant?: 'sidebar' | 'floating' | 'inset'
}) {
  return (
    <div className="h-dvh transform-gpu overflow-hidden">
      <SidebarProvider defaultOpen={defaultOpen} className="h-full min-h-0">
        <Sidebar
          collapsible={collapsible}
          variant={variant}
          className="absolute h-full"
          labels={{
            title: 'Navigation',
            description: 'Pages of the workspace',
          }}
        >
          <SidebarHeader>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton size="lg" tooltip="Acme Inc.">
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground">
                    A
                  </span>
                  <span className="truncate font-medium">Acme Inc.</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarHeader>
          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupLabel>Workspace</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {ITEMS.map((item) => (
                    <SidebarMenuItem key={item.title}>
                      <SidebarMenuButton
                        render={<a href="#" />}
                        isActive={item.title === 'Home'}
                        aria-current={
                          item.title === 'Home' ? 'page' : undefined
                        }
                        tooltip={item.title}
                      >
                        <item.icon />
                        <span>{item.title}</span>
                      </SidebarMenuButton>
                      {item.badge && (
                        <SidebarMenuBadge>{item.badge}</SidebarMenuBadge>
                      )}
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </SidebarContent>
          <SidebarFooter>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton render={<a href="#" />} tooltip="Settings">
                  <Settings />
                  <span>Settings</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarFooter>
          <SidebarRail label="Toggle navigation" />
        </Sidebar>
        <SidebarInset className="min-w-0">
          <header className="flex h-12 items-center gap-2 border-b px-3">
            <SidebarTrigger label="Toggle navigation" />
            <h1 className="text-sm font-medium">Home</h1>
          </header>
          <div className="flex flex-col gap-3 p-4">
            <div className="h-24 rounded-xl bg-muted" />
            <div className="h-24 rounded-xl bg-muted" />
          </div>
        </SidebarInset>
      </SidebarProvider>
    </div>
  )
}

function sidebarState(canvasElement: HTMLElement) {
  return canvasElement
    .querySelector('[data-slot=sidebar][data-state]')
    ?.getAttribute('data-state')
}

export const Expanded: Story = {
  render: () => <Workspace />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const trigger = canvasElement.querySelector<HTMLElement>(
      '[data-slot=sidebar-trigger]',
    )!
    await expect(trigger).toHaveAccessibleName('Toggle navigation')
    await expect(sidebarState(canvasElement)).toBe('expanded')
    await expect(canvas.getByRole('link', { name: 'Home' })).toHaveAttribute(
      'aria-current',
      'page',
    )
    trigger.focus()
    await userEvent.keyboard('{Enter}')
    await waitFor(() => expect(sidebarState(canvasElement)).toBe('collapsed'))
    await userEvent.keyboard(' ')
    await waitFor(() => expect(sidebarState(canvasElement)).toBe('expanded'))
    await userEvent.keyboard('{Control>}b{/Control}')
    await waitFor(() => expect(sidebarState(canvasElement)).toBe('collapsed'))
    await userEvent.keyboard('{Control>}b{/Control}')
    await waitFor(() => expect(sidebarState(canvasElement)).toBe('expanded'))
  },
}

export const CollapsedToIcons: Story = {
  render: () => <Workspace collapsible="icon" defaultOpen={false} />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(sidebarState(canvasElement)).toBe('collapsed')
    await expect(
      canvasElement.querySelector('[data-slot=sidebar]'),
    ).toHaveAttribute('data-collapsible', 'icon')
    const inbox = canvas.getByRole('link', { name: 'Inbox' })
    await expect(inbox).toBeVisible()
    await userEvent.tab()
    await userEvent.tab()
    await expect(canvas.getByRole('link', { name: 'Home' })).toHaveFocus()
    await userEvent.tab()
    await expect(inbox).toHaveFocus()
    await waitFor(() =>
      expect(
        document.querySelector('[data-slot=tooltip-content]'),
      ).toHaveTextContent('Inbox'),
    )
  },
}

export const Floating: Story = {
  render: () => <Workspace variant="floating" collapsible="icon" />,
  play: async ({ canvasElement }) => {
    await expect(
      canvasElement.querySelector('[data-slot=sidebar]'),
    ).toHaveAttribute('data-variant', 'floating')
  },
}

export const PhoneWidth: Story = {
  render: () => <Workspace />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const trigger = canvasElement.querySelector<HTMLElement>(
      '[data-slot=sidebar-trigger]',
    )!
    await expect(trigger).toHaveAccessibleName('Toggle navigation')
    await expect(trigger).toBeVisible()
    if (!window.matchMedia('(max-width: 47.99rem)').matches) {
      await expect(sidebarState(canvasElement)).toBe('expanded')
      return
    }
    trigger.focus()
    await userEvent.keyboard('{Enter}')
    const sheet = await within(document.body).findByRole('dialog', {
      name: 'Navigation',
    })
    await waitFor(() => expect(sheet).toBeVisible())
    await userEvent.keyboard('{Escape}')
    await waitFor(() =>
      expect(
        within(document.body).queryByRole('dialog'),
      ).not.toBeInTheDocument(),
    )
  },
}
