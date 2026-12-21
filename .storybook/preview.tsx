import type { Preview } from '@storybook/nextjs-vite'
import { useEffect } from 'react'
import { fontVariables } from '../lib/fonts'
import { COLOR_THEME } from '../lib/color-theme'
import { a11yRules } from './a11y'
import '../app/globals.css'
import {
  ThemeProvider,
  type ThemePreference,
} from '../components/theme/ThemeProvider'
import { LocaleProvider, type Locale } from '../stories/docs/DocKit'

document.querySelector('base[target]')?.setAttribute('target', '_self')

function WithTheme({
  theme,
  children,
}: {
  theme: ThemePreference
  children: React.ReactNode
}) {
  useEffect(() => {
    document.documentElement.dataset.colorTheme = COLOR_THEME
    document.documentElement.classList.toggle('dark', theme === 'dark')
    document.documentElement.classList.add(...fontVariables.split(' '))
  }, [theme])

  return <ThemeProvider initialPreference={theme}>{children}</ThemeProvider>
}

const preview: Preview = {
  parameters: {
    options: {
      storySort: {
        order: [
          'Foundations',
          [
            'Color',
            'Typography',
            'Spacing',
            'Shape',
            'Motion',
            'Icons',
            'Breakpoints',
          ],
          'Patterns',
          ['Forms', 'States', 'Lists', 'Actions', 'Wording'],
          'Pages',
          'Layout',
          'Common',
          'Forms',
          'Theme',
          'UI',
        ],
      },
    },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    nextjs: {
      appDirectory: true,
    },
    a11y: {
      test: 'error',
      config: { rules: a11yRules },
    },
  },
  globalTypes: {
    theme: {
      description: 'Theme',
      defaultValue: 'light',
      toolbar: {
        title: 'Theme',
        icon: 'sun',
        items: [
          { value: 'light', title: 'Light', icon: 'sun' },
          { value: 'dark', title: 'Dark', icon: 'moon' },
        ],
        dynamicTitle: true,
      },
    },
    locale: {
      description: 'Language of the guideline pages',
      defaultValue: 'ja',
      toolbar: {
        title: 'Language',
        icon: 'globe',
        items: [
          { value: 'ja', title: '日本語' },
          { value: 'en', title: 'English' },
        ],
        dynamicTitle: true,
      },
    },
  },
  decorators: [
    (Story, context) => {
      const theme: ThemePreference =
        context.globals.theme === 'dark' ? 'dark' : 'light'
      const locale: Locale = context.globals.locale === 'en' ? 'en' : 'ja'
      return (
        <WithTheme theme={theme}>
          <LocaleProvider locale={locale}>
            <Story />
          </LocaleProvider>
        </WithTheme>
      )
    },
  ],
}

export default preview
