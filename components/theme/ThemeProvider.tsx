'use client'

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { THEME_COOKIE, type ThemeMode, type ThemePreference } from '@/lib/theme'

export type { ThemePreference } from '@/lib/theme'

interface ThemeContextValue {
  mode: ThemeMode
  preference: ThemePreference
  setPreference: (pref: ThemePreference) => void
}

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined)
const DARK_QUERY = '(prefers-color-scheme: dark)'

function applyMode(mode: ThemeMode) {
  document.documentElement.classList.toggle('dark', mode === 'dark')
}

function resolveMode(preference: ThemePreference): ThemeMode {
  if (preference !== 'system') return preference
  return window.matchMedia(DARK_QUERY).matches ? 'dark' : 'light'
}

export function ThemeProvider({
  children,
  initialPreference,
}: {
  children: ReactNode
  initialPreference: ThemePreference
}) {
  const [preference, setPreferenceState] =
    useState<ThemePreference>(initialPreference)
  const [mode, setMode] = useState<ThemeMode>(
    initialPreference === 'dark' ? 'dark' : 'light',
  )

  useEffect(() => {
    if (preference !== 'system') return
    const mediaQuery = window.matchMedia(DARK_QUERY)
    const sync = () => {
      const next = resolveMode('system')
      setMode(next)
      applyMode(next)
    }
    sync()
    mediaQuery.addEventListener('change', sync)
    return () => mediaQuery.removeEventListener('change', sync)
  }, [preference])

  const value = useMemo<ThemeContextValue>(
    () => ({
      mode,
      preference,
      setPreference: (next) => {
        document.cookie = `${THEME_COOKIE}=${next};path=/;max-age=31536000;SameSite=Lax`
        const nextMode = resolveMode(next)
        setPreferenceState(next)
        setMode(nextMode)
        applyMode(nextMode)
      },
    }),
    [mode, preference],
  )

  return <ThemeContext value={value}>{children}</ThemeContext>
}

export function useTheme(): ThemeContextValue {
  const context = useContext(ThemeContext)
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider')
  }
  return context
}
