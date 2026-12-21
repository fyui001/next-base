'use client'

import {
  createContext,
  useContext,
  useEffect,
  useState,
  useSyncExternalStore,
} from 'react'
import { cn } from '@/lib/utils'

export type Locale = 'ja' | 'en'
export type Text = Record<Locale, string>

const LocaleContext = createContext<Locale>('ja')

export function LocaleProvider({
  locale,
  children,
}: {
  locale: Locale
  children: React.ReactNode
}) {
  useEffect(() => {
    document.documentElement.lang = locale
  }, [locale])

  return (
    <LocaleContext.Provider value={locale}>{children}</LocaleContext.Provider>
  )
}

export function useT() {
  const locale = useContext(LocaleContext)
  return (text: Text) => text[locale]
}

export function DocPage({
  title,
  lead,
  children,
}: {
  title: Text
  lead: Text
  children: React.ReactNode
}) {
  const t = useT()
  return (
    <main className="mx-auto flex max-w-4xl flex-col gap-10 p-8 2xl:max-w-7xl">
      <header className="flex flex-col gap-2">
        <h1 data-doc="h1" className="font-heading text-2xl font-medium">
          {t(title)}
        </h1>
        <p data-doc="p" className="text-base text-muted-foreground">
          {t(lead)}
        </p>
      </header>
      {children}
    </main>
  )
}

export function DocSection({
  title,
  lead,
  children,
}: {
  title: Text
  lead?: Text
  children: React.ReactNode
}) {
  const t = useT()
  return (
    <section className="flex flex-col gap-4">
      <div className="flex flex-col gap-1">
        <h2 data-doc="h2" className="font-heading text-lg font-medium">
          {t(title)}
        </h2>
        {lead && <Note>{lead}</Note>}
      </div>
      {children}
    </section>
  )
}

export function Note({ children }: { children: Text }) {
  const t = useT()
  return (
    <p data-doc="p" className="text-sm text-muted-foreground">
      {t(children)}
    </p>
  )
}

export function Rules({ items }: { items: Text[] }) {
  const t = useT()
  return (
    <ul data-doc="list" className="flex list-disc flex-col gap-2 pl-5 text-sm">
      {items.map((item) => (
        <li key={item.en}>{t(item)}</li>
      ))}
    </ul>
  )
}

export function TokenName({ children }: { children: string }) {
  return (
    <code className="rounded-sm bg-muted px-1.5 py-0.5 font-mono text-xs">
      {children}
    </code>
  )
}

function subscribeToTheme(onChange: () => void) {
  const observer = new MutationObserver(onChange)
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['class'],
  })
  return () => observer.disconnect()
}

export function useThemed(read: () => string) {
  return useSyncExternalStore(subscribeToTheme, read, () => '')
}

export function Computed({
  className,
  property,
}: {
  className: string
  property: 'fontSize' | 'lineHeight' | 'width' | 'height' | 'borderRadius'
}) {
  const [element, setElement] = useState<HTMLSpanElement | null>(null)
  const value = useThemed(() =>
    element ? getComputedStyle(element)[property] : '',
  )

  return (
    <span className="tabular-nums">
      <span
        ref={setElement}
        aria-hidden
        className={`pointer-events-none invisible absolute ${className}`}
      />
      {value}
    </span>
  )
}

export function DocTable({
  head,
  children,
}: {
  head: Text[]
  children: React.ReactNode
}) {
  const t = useT()
  return (
    <div className="overflow-x-auto rounded-xl border">
      <table
        data-doc="table"
        className={cn(
          'w-full table-fixed text-left text-sm [&_th:first-child]:w-36 sm:[&_th:first-child]:w-44 [&_th:nth-child(2):not(:last-child)]:w-44',
          head.length > 2 && 'min-w-xl',
        )}
      >
        <thead className="bg-table-header text-table-header-foreground">
          <tr>
            {head.map((cell) => (
              <th key={cell.en} scope="col" className="px-3 py-2 font-medium">
                {t(cell)}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="[&_td]:px-3 [&_td]:py-2 [&_tr]:border-t [&_tr]:align-middle">
          {children}
        </tbody>
      </table>
    </div>
  )
}

export interface Source {
  label: string
  href: string
}

function SourceLink({ source }: { source: Source }) {
  const t = useT()
  return (
    <span className="text-xs text-muted-foreground">
      {t({ ja: '出典: ', en: 'Source: ' })}
      <a
        href={source.href}
        target="_blank"
        rel="noreferrer"
        className="underline underline-offset-4"
      >
        {source.label}
      </a>
    </span>
  )
}

export interface SourcedRule {
  text: Text
  source: Source
}

export function SourcedRules({ items }: { items: SourcedRule[] }) {
  const t = useT()
  return (
    <ul data-doc="list" className="flex list-disc flex-col gap-3 pl-5 text-sm">
      {items.map((item) => (
        <li key={item.text.en}>
          <span className="flex flex-col gap-0.5">
            {t(item.text)}
            <SourceLink source={item.source} />
          </span>
        </li>
      ))}
    </ul>
  )
}

export function Example({
  kind,
  caption,
  source,
  children,
}: {
  kind: 'do' | 'dont'
  caption: Text
  source: Source
  children: React.ReactNode
}) {
  const t = useT()
  const good = kind === 'do'
  return (
    <figure className="flex flex-col overflow-hidden rounded-xl border">
      <div className="flex min-h-28 flex-wrap items-center justify-center gap-2 bg-muted/40 p-6">
        {children}
      </div>
      <figcaption
        data-doc="example"
        className="flex flex-col gap-1 border-t p-3 text-sm"
      >
        <span
          className={
            good ? 'font-medium text-success' : 'font-medium text-destructive'
          }
        >
          {good
            ? t({ ja: '✓ よい例', en: '✓ Do' })
            : t({ ja: '✗ よくない例', en: '✗ Don’t' })}
        </span>
        <span>{t(caption)}</span>
        <SourceLink source={source} />
      </figcaption>
    </figure>
  )
}

export function Examples({ children }: { children: React.ReactNode }) {
  return <div className="grid gap-4 sm:grid-cols-2">{children}</div>
}

export function Code({ children }: { children: string }) {
  return (
    <pre
      data-doc="code"
      tabIndex={0}
      className="overflow-x-auto rounded-xl border bg-muted/40 p-4 font-mono text-xs leading-5"
    >
      <code>{children}</code>
    </pre>
  )
}
