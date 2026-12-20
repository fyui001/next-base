export type ThemeMode = 'light' | 'dark'
export type ThemePreference = ThemeMode | 'system'

export const THEME_COOKIE = 'next-base-theme-mode'

export function parseThemePreference(raw: string | undefined): ThemePreference {
  return raw === 'light' || raw === 'dark' ? raw : 'system'
}

export const COLOR_THEMES = [
  'neutral',
  'amber',
  'blue',
  'cyan',
  'emerald',
  'fuchsia',
  'green',
  'indigo',
  'lime',
  'orange',
  'pink',
  'purple',
  'red',
  'rose',
  'sky',
  'teal',
  'violet',
  'yellow',
] as const

export type ColorTheme = (typeof COLOR_THEMES)[number]

export const COLOR_THEME: ColorTheme = 'blue'
