import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { basename, dirname, extname } from 'node:path'
import { rulePages } from './rule-pages.mjs'

const NAMESPACE = '@next-base'
const OUTPUT = 'registry.json'
const PROVIDED = new Set(['next', 'react', 'react-dom'])

const ROOTS = [
  ...readdirSync('components/ui')
    .filter((file) => file.endsWith('.tsx'))
    .sort()
    .map((file) => `components/ui/${file}`),
  'components/common/DataTable.tsx',
  'components/common/DataTableColumnVisibility.tsx',
  'components/states/ServiceProblem.tsx',
  'components/states/PageNotFound.tsx',
  'hooks/useListUrlState.ts',
  'lib/listQuery.ts',
  'lib/format.ts',
]

const FOUNDATIONS = {
  name: 'foundations',
  type: 'registry:item',
  title: 'Foundations',
  description:
    'Color, type, spacing, radius, elevation and motion tokens, the main color themes and the fonts.',
  dependencies: ['tw-animate-css', 'shadcn'],
  files: [
    {
      path: 'app/foundations.css',
      type: 'registry:file',
      target: '~/app/foundations.css',
    },
    {
      path: 'app/color-themes.css',
      type: 'registry:file',
      target: '~/app/color-themes.css',
    },
    { path: 'lib/fonts.ts', type: 'registry:lib', target: '@lib/fonts.ts' },
  ],
}

const IMPORT = /(?:import|export)\s[^'"]*?from\s+'([^']+)'|import\s+'([^']+)'/g

const packageJson = JSON.parse(readFileSync('package.json', 'utf8'))
const versions = { ...packageJson.devDependencies, ...packageJson.dependencies }

function resolveLocal(specifier) {
  const base = specifier.slice(2)
  const found = ['.tsx', '.ts'].map((ext) => base + ext).find(existsSync)
  if (!found) throw new Error(`Cannot resolve ${specifier}`)
  return found
}

function packageName(specifier) {
  const parts = specifier.split('/')
  return specifier.startsWith('@') ? parts.slice(0, 2).join('/') : parts[0]
}

function kebab(name) {
  return name.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase()
}

function readImports(path) {
  const local = new Set()
  const packages = new Set()
  for (const match of readFileSync(path, 'utf8').matchAll(IMPORT)) {
    const specifier = match[1] ?? match[2]
    if (specifier.startsWith('.'))
      throw new Error(`${path}: use @/ instead of ${specifier}`)
    if (specifier.startsWith('@/')) local.add(resolveLocal(specifier))
    else packages.add(packageName(specifier))
  }
  return { local, packages }
}

function collect() {
  const files = new Map()
  const queue = [...ROOTS]
  while (queue.length > 0) {
    const path = queue.shift()
    if (files.has(path)) continue
    const imports = readImports(path)
    files.set(path, imports)
    queue.push(...imports.local)
  }
  return files
}

function placement(path) {
  const stem = basename(path, extname(path))
  if (path.startsWith('components/ui/'))
    return { type: 'registry:ui', name: stem }
  if (path.startsWith('hooks/'))
    return {
      type: 'registry:hook',
      name: kebab(stem),
      target: `@hooks/${basename(path)}`,
    }
  if (path.startsWith('lib/'))
    return {
      type: 'registry:lib',
      name: kebab(stem),
      target: `@lib/${path.slice(4)}`,
    }
  if (path.startsWith('components/'))
    return {
      type: 'registry:component',
      name: kebab(stem),
      target: `@components/${path.slice('components/'.length)}`,
    }
  return {
    type: 'registry:file',
    name: `${kebab(stem)}-${dirname(path)}`,
    target: `~/${path}`,
  }
}

function nameItems(paths) {
  const names = new Map()
  const taken = new Set([FOUNDATIONS.name, 'rules'])
  for (const path of paths.filter((p) => p.startsWith('components/ui/'))) {
    const { name } = placement(path)
    names.set(path, name)
    taken.add(name)
  }
  for (const path of paths.filter((p) => !p.startsWith('components/ui/'))) {
    const { name } = placement(path)
    const unique = taken.has(name)
      ? `${dirname(path).split('/').pop()}-${name}`
      : name
    if (taken.has(unique)) throw new Error(`Two items are named ${unique}`)
    names.set(path, unique)
    taken.add(unique)
  }
  return names
}

const RULES = {
  name: 'rules',
  type: 'registry:item',
  title: 'Rules',
  description:
    'The foundations, screen patterns and component guidelines as Markdown, for people and coding agents.',
  files: [{ file: 'index.md' }, ...rulePages()].map(({ file }) => ({
    path: `storybook-static/rules/${file}`,
    type: 'registry:file',
    target: `~/docs/next-base/${file}`,
  })),
}

function dependency(name) {
  const version = versions[name]
  if (!version) throw new Error(`${name} is imported but not in package.json`)
  return `${name}@${version}`
}

function build() {
  const files = collect()
  const paths = [...files.keys()].sort()
  const names = nameItems(paths)
  const items = paths.map((path) => {
    const { local, packages } = files.get(path)
    const { type, target } = placement(path)
    return {
      name: names.get(path),
      type,
      dependencies: [...packages]
        .filter((name) => !PROVIDED.has(name))
        .sort()
        .map(dependency),
      registryDependencies: [
        `${NAMESPACE}/${FOUNDATIONS.name}`,
        ...[...local].map((dep) => `${NAMESPACE}/${names.get(dep)}`).sort(),
      ],
      files: [{ path, type, ...(target ? { target } : {}) }],
    }
  })
  return {
    $schema: 'https://ui.shadcn.com/schema/registry.json',
    name: 'next-base',
    homepage: 'https://fyui001.github.io/next-base/',
    items: [
      {
        ...FOUNDATIONS,
        dependencies: FOUNDATIONS.dependencies.map(dependency),
      },
      ...items,
      RULES,
    ],
  }
}

const registry = build()

if (process.argv.includes('--check')) {
  const current = existsSync(OUTPUT)
    ? JSON.parse(readFileSync(OUTPUT, 'utf8'))
    : null
  if (JSON.stringify(current) !== JSON.stringify(registry)) {
    console.error(`${OUTPUT} is out of date. Run: node scripts/registry.mjs`)
    process.exit(1)
  }
} else {
  writeFileSync(OUTPUT, `${JSON.stringify(registry, null, 2)}\n`)
}
