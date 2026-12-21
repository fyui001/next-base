import { cookies } from 'next/headers'
import AppShell from '@/components/layout/AppShell'
import { SIDEBAR_COOKIE_NAME } from '@/lib/sidebar'

export default async function AppLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const cookieStore = await cookies()
  return (
    <AppShell
      defaultOpen={cookieStore.get(SIDEBAR_COOKIE_NAME)?.value !== 'false'}
    >
      {children}
    </AppShell>
  )
}
