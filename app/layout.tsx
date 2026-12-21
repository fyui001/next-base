import type { Metadata } from 'next'
import { cookies } from 'next/headers'
import './globals.css'
import { ThemeProvider } from '@/components/theme/ThemeProvider'
import { NO_FLASH_THEME_SCRIPT } from '@/components/theme/noFlashThemeScript'
import { Toaster } from '@/components/ui/sonner'
import { fontVariables } from '@/lib/fonts'
import { COLOR_THEME } from '@/lib/color-theme'
import { THEME_COOKIE, parseThemePreference } from '@/lib/theme'
import { cn } from '@/lib/utils'

export const metadata: Metadata = {
  title: {
    template: '%s | next-base',
    default: 'next-base',
  },
  description: 'A general-purpose Next.js development base.',
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const preference = parseThemePreference(
    (await cookies()).get(THEME_COOKIE)?.value,
  )

  return (
    <html
      lang="en"
      data-color-theme={COLOR_THEME}
      className={cn(preference === 'dark' && 'dark', fontVariables)}
      suppressHydrationWarning
    >
      <body suppressHydrationWarning>
        {preference === 'system' && (
          <script
            id="no-flash-theme-init"
            dangerouslySetInnerHTML={{ __html: NO_FLASH_THEME_SCRIPT }}
          />
        )}
        <ThemeProvider initialPreference={preference}>
          {children}
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  )
}
