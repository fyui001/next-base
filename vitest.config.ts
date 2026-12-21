import { readFileSync } from 'node:fs'
import path from 'node:path'
import { storybookTest } from '@storybook/addon-vitest/vitest-plugin'
import { playwright } from '@vitest/browser-playwright'
import { defineConfig } from 'vitest/config'

const themes = ['light', 'dark'] as const

const highlighterImports = [
  ...readFileSync(
    path.join(import.meta.dirname, 'lib/highlighter.tsx'),
    'utf8',
  ).matchAll(/import\('(shiki\/[^']+)'\)/g),
].map((match) => match[1])

export default defineConfig({
  optimizeDeps: { include: highlighterImports },
  test: {
    projects: themes.map((theme) => ({
      extends: true,
      plugins: [
        storybookTest({
          configDir: path.join(import.meta.dirname, '.storybook'),
          initialGlobals: { theme },
        }),
      ],
      test: {
        name: `storybook-${theme}`,
        browser: {
          enabled: true,
          headless: true,
          provider: playwright(),
          instances: [{ browser: 'chromium' }],
        },
      },
    })),
  },
})
