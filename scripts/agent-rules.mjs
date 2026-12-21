import { spawn } from 'node:child_process'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { chromium } from 'playwright'
import { rulePages } from './rule-pages.mjs'

const STATIC_DIR = 'storybook-static'
const OUTPUT = `${STATIC_DIR}/rules`
const SITE = 'https://fyui001.github.io/next-base'
const PORT = 6007
const ORIGIN = `http://127.0.0.1:${PORT}`

function storyEntries() {
  const index = JSON.parse(readFileSync(`${STATIC_DIR}/index.json`, 'utf8'))
  const byTitle = new Map()
  for (const entry of Object.values(index.entries)) {
    if (entry.type !== 'story') continue
    const isRules =
      entry.name === 'Guidelines' ||
      entry.title.startsWith('Foundations/') ||
      entry.title.startsWith('Patterns/')
    if (isRules && !byTitle.has(entry.title)) byTitle.set(entry.title, entry.id)
  }
  return byTitle
}

function extract(site) {
  const text = (node) => node.textContent.replace(/\s+/g, ' ').trim()
  const isBlock = (element) => {
    const display = getComputedStyle(element).display
    const parent = getComputedStyle(element.parentElement).display
    return !['inline', 'inline-block', 'contents'].includes(display) || /flex|grid/.test(parent)
  }
  const url = (href) => href.replace(location.origin, site)

  const inline = (node) => {
    if (node.nodeType === Node.TEXT_NODE) return node.textContent
    if (node.nodeType !== Node.ELEMENT_NODE) return ''
    const tag = node.tagName.toLowerCase()
    if (tag === 'svg' || node.getAttribute('aria-hidden') === 'true') return ''
    if (tag === 'code' || tag === 'kbd') return ` \`${text(node)}\` `
    if (tag === 'a') return ` [${text(node)}](${url(node.href)}) `
    if (tag === 'br') return ' '
    const inner = [...node.childNodes].map(inline).join('')
    return isBlock(node) ? ` ${inner} ` : inner
  }
  const line = (node) => inline(node).replace(/\s+/g, ' ').trim()
  const cell = (node) => line(node).replaceAll('|', '\\|')

  const blocks = [...document.querySelectorAll('[data-doc]')].filter(
    (element) => !element.parentElement.closest('[data-doc]'),
  )
  return blocks.map((element) => {
    switch (element.dataset.doc) {
      case 'h1':
        return `# ${line(element)}`
      case 'h2':
        return `## ${line(element)}`
      case 'p':
        return line(element)
      case 'list':
        return [...element.children].map((item) => `- ${line(item)}`).join('\n')
      case 'example': {
        const [label, caption, source] = [...element.children].map(line)
        return `- ${label.replace(/^[✓✗] /, '')}: ${caption} ${source}`
      }
      case 'code':
        return `\`\`\`tsx\n${element.textContent.trimEnd()}\n\`\`\``
      case 'table': {
        const head = [...element.querySelectorAll('thead th')].map(cell)
        const rows = [...element.querySelectorAll('tbody tr')].map(
          (row) => `| ${[...row.children].map(cell).join(' | ')} |`,
        )
        return [`| ${head.join(' | ')} |`, `| ${head.map(() => '---').join(' | ')} |`, ...rows].join('\n')
      }
      default:
        throw new Error(`Unknown data-doc: ${element.dataset.doc}`)
    }
  })
}

async function render(page, id) {
  await page.goto(`${ORIGIN}/iframe.html?id=${id}&viewMode=story&globals=locale:en`)
  await page.locator('[data-doc="h1"]').waitFor()
  await page.evaluate(() => document.fonts.ready)
  const blocks = (await page.evaluate(extract, SITE)).filter(
    (block, index, all) => !block.startsWith('## ') || (all[index + 1] && !all[index + 1].startsWith('## ')),
  )
  return `${blocks.join('\n\n').replace(/^(- .*)\n\n(?=- )/gm, '$1\n')}\n`
}

function lead(markdown) {
  return markdown.split('\n\n')[1] ?? ''
}

function indexFile(pages, link) {
  const groups = ['Foundations', 'Patterns', 'UI']
  const sections = groups.map((group) => {
    const items = pages
      .filter((page) => page.title.startsWith(`${group}/`))
      .map((page) => `- [${page.title.slice(group.length + 1)}](${link(page)}): ${page.lead}`)
    return `## ${group}\n\n${items.join('\n')}`
  })
  return [
    '# next-base rules',
    'Rules for building screens with the next-base components. Foundations are the tokens (color, type, spacing, shape, motion, icons, breakpoints). Patterns are how screens are put together and worded. UI has one page per component: when to use it, its parts and states, and the code.',
    ...sections,
  ].join('\n\n') + '\n'
}

async function main() {
  const server = spawn('node_modules/.bin/http-server', [STATIC_DIR, '-a', '127.0.0.1', '-p', String(PORT), '--silent'])
  const browser = await chromium.launch()
  try {
    await new Promise((resolve) => setTimeout(resolve, 1000))
    const entries = storyEntries()
    const expected = rulePages().map((page) => page.title)
    const missing = expected.filter((title) => !entries.has(title))
    const extra = [...entries.keys()].filter((title) => !expected.includes(title))
    if (missing.length > 0 || extra.length > 0) {
      throw new Error(`Rule pages differ from Storybook. Missing: ${missing}. Extra: ${extra}.`)
    }

    mkdirSync(OUTPUT, { recursive: true })
    const page = await browser.newPage()
    const pages = []
    for (const { title, file } of rulePages()) {
      const markdown = await render(page, entries.get(title))
      writeFileSync(`${OUTPUT}/${file}`, markdown)
      pages.push({ title, file, lead: lead(markdown) })
    }
    writeFileSync(`${OUTPUT}/index.md`, indexFile(pages, (page) => page.file))
    writeFileSync(`${STATIC_DIR}/llms.txt`, indexFile(pages, (page) => `${SITE}/rules/${page.file}`))
    console.log(`Wrote ${pages.length} rule pages to ${OUTPUT}`)
  } finally {
    await browser.close()
    server.kill()
  }
}

await main()
