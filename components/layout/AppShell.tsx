'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { LogOut, Menu, PanelLeft, User } from 'lucide-react'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Sheet, SheetContent, SheetTitle } from '@/components/ui/sheet'
import { ThemeToggle } from '@/components/theme/ThemeToggle'
import SideNav from '@/components/layout/SideNav'
import {
  APP_NAME,
  NAV_ITEMS,
  SIDEBAR_COOKIE,
} from '@/components/layout/navConfig'
import { cn } from '@/lib/utils'

function usePageTitle() {
  const pathname = usePathname()
  return (
    NAV_ITEMS.find(
      (item) => pathname === item.href || pathname.startsWith(`${item.href}/`),
    )?.label ?? APP_NAME
  )
}

function UserMenu() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button variant="ghost" className="gap-2 px-2" aria-label="Account">
            <Avatar className="size-7">
              <AvatarFallback>
                <User className="size-3.5" />
              </AvatarFallback>
            </Avatar>
            <span className="hidden text-sm sm:inline">Account</span>
          </Button>
        }
      />
      <DropdownMenuContent align="end" className="w-44">
        <DropdownMenuGroup>
          <DropdownMenuLabel>My account</DropdownMenuLabel>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem render={<Link href="/settings">Settings</Link>} />
        <DropdownMenuSeparator />
        <DropdownMenuItem disabled>
          <LogOut className="mr-2 size-4" />
          Sign out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

export default function AppShell({
  children,
  defaultCollapsed = false,
}: {
  children: React.ReactNode
  defaultCollapsed?: boolean
}) {
  const [collapsed, setCollapsed] = useState(defaultCollapsed)
  const [mobileOpen, setMobileOpen] = useState(false)
  const pageTitle = usePageTitle()

  function toggleCollapsed() {
    const next = !collapsed
    setCollapsed(next)
    document.cookie = `${SIDEBAR_COOKIE}=${next ? 1 : 0}; path=/; max-age=31536000; SameSite=Lax`
  }

  return (
    <div className="flex h-dvh overflow-hidden">
      <aside
        className={cn(
          'hidden shrink-0 flex-col overflow-hidden border-r bg-muted/30 motion-safe:transition-all motion-safe:duration-150 md:flex',
          collapsed ? 'w-14' : 'w-64',
        )}
        aria-label="Sidebar"
      >
        <div className="flex h-12 items-center px-3">
          {!collapsed && (
            <Link href="/dashboard" className="font-semibold">
              {APP_NAME}
            </Link>
          )}
        </div>
        <div className="flex-1 overflow-y-auto">
          <SideNav collapsed={collapsed} />
        </div>
      </aside>

      <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
        <SheetContent side="left" className="w-64 p-0">
          <SheetTitle className="flex h-12 items-center px-3 text-base font-semibold">
            {APP_NAME}
          </SheetTitle>
          <SideNav onNavigate={() => setMobileOpen(false)} />
        </SheetContent>
      </Sheet>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-12 shrink-0 items-center gap-2 border-b bg-background px-3">
          <Button
            variant="ghost"
            size="icon-sm"
            className="md:hidden"
            aria-label="Open menu"
            onClick={() => setMobileOpen(true)}
          >
            <Menu className="size-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon-sm"
            className="hidden md:inline-flex"
            aria-label="Toggle sidebar"
            aria-expanded={!collapsed}
            onClick={toggleCollapsed}
          >
            <PanelLeft className="size-4" />
          </Button>
          <h1 className="text-base font-semibold">{pageTitle}</h1>
          <div className="flex-1" />
          <ThemeToggle />
          <UserMenu />
        </header>

        <main className="flex min-h-0 flex-1 flex-col overflow-hidden">
          {children}
        </main>
      </div>
    </div>
  )
}
