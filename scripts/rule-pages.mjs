import { readFileSync, readdirSync } from 'node:fs'

const TITLE = /title:\s*'([^']+)'/

export function rulePages() {
  return readdirSync('stories', { recursive: true })
    .filter((path) => path.endsWith('.stories.tsx'))
    .map((path) => readFileSync(`stories/${path}`, 'utf8'))
    .filter((source) => TITLE.test(source))
    .map((source) => ({ source, title: source.match(TITLE)[1] }))
    .filter(
      ({ source, title }) =>
        title.startsWith('Foundations/') ||
        title.startsWith('Patterns/') ||
        /export const Guidelines\b/.test(source),
    )
    .map(({ title }) => ({
      title,
      file: `${title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.md`,
    }))
    .sort((a, b) => a.file.localeCompare(b.file))
}
