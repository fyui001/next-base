import { cookies } from 'next/headers'
import AppShell from '@/components/layout/AppShell'
import { SIDEBAR_COOKIE } from '@/components/layout/navConfig'

export default async function AppLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const cookieStore = await cookies()
  return (
    <AppShell defaultCollapsed={cookieStore.get(SIDEBAR_COOKIE)?.value === '1'}>
      {children}
    </AppShell>
  )
}
