export type ThemeMode = 'light' | 'dark'
export type ThemePreference = ThemeMode | 'system'

export const THEME_COOKIE = 'next-base-theme-mode'

export function parseThemePreference(raw: string | undefined): ThemePreference {
  return raw === 'light' || raw === 'dark' ? raw : 'system'
}
