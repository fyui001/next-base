import { Search } from 'lucide-react'
import DataTable, {
  type DataTableColumnDef,
} from '@/components/common/DataTable'
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from '@/components/ui/input-group'
import {
  Code,
  DocPage,
  DocSection,
  SourcedRules,
  useT,
  type SourcedRule,
} from '../docs/DocKit'

const CARBON_TABLE = {
  label: 'Carbon Design System — Data table usage',
  href: 'https://carbondesignsystem.com/components/data-table/usage/',
}
const GOV_UK_SUMMARY = {
  label: 'GOV.UK Design System — Summary list',
  href: 'https://design-system.service.gov.uk/components/summary-list/',
}

const LISTS: SourcedRule[] = [
  {
    text: {
      ja: '検索欄は、表の見出しの下の左に置きます。DataTable の toolbar に渡します。',
      en: 'Put the search field on the left, under the table’s title. Pass it in DataTable’s toolbar.',
    },
    source: CARBON_TABLE,
  },
  {
    text: {
      ja: 'ページ送りは、表の下に置きます。DataTable は pagination を渡すと下に出します。',
      en: 'Put pagination at the bottom of the table. DataTable places it there when pagination is passed.',
    },
    source: CARBON_TABLE,
  },
]

const DETAILS: SourcedRule[] = [
  {
    text: {
      ja: '1 件の詳しい内容は、項目名と値を 1 行ずつ並べた一覧(dl)で見せます。',
      en: 'Show the details of one record as a list of rows, each with a name and a value (dl).',
    },
    source: GOV_UK_SUMMARY,
  },
  {
    text: {
      ja: '行ごとに「Change」のような操作を置くときは、読み上げ用の隠れた文字で、どの行の操作かを足します(「Change name」)。',
      en: 'When a row has an action such as “Change”, add visually hidden text that names the row (“Change name”).',
    },
    source: GOV_UK_SUMMARY,
  },
]

interface Member {
  name: string
  role: string
}

const COLUMNS: DataTableColumnDef<Member>[] = [
  { accessorKey: 'name', header: 'Name' },
  { accessorKey: 'role', header: 'Role' },
]

const MEMBERS: Member[] = [
  { name: 'Avery Adams', role: 'Admin' },
  { name: 'Blair Brooks', role: 'Editor' },
]

const CODE = `<DataTable
  title="Users"
  toolbar={<InputGroup>…</InputGroup>}
  pagination={{ currentPage, lastPage, perPage, total }}
  onPageChange={…}
  …
/>

components/page-component/UserDetailPage.tsx   the details as a dl`

export function ListsGuide() {
  const t = useT()
  return (
    <DocPage
      title={{ ja: '一覧と詳細', en: 'Lists and details' }}
      lead={{
        ja: '表で一覧を見せる画面と、そこから開く 1 件の画面の組み方です。見本は /users と /users/[id] です。',
        en: 'How to build a screen that lists records in a table, and the screen for one record opened from it. /users and /users/[id] are the working examples.',
      }}
    >
      <DocSection title={{ ja: '一覧', en: 'Lists' }}>
        <SourcedRules items={LISTS} />
        <div className="flex h-72 flex-col">
          <DataTable
            title="Members"
            toolbar={
              <InputGroup className="w-full max-w-sm">
                <InputGroupAddon>
                  <Search />
                </InputGroupAddon>
                <InputGroupInput
                  type="search"
                  aria-label={t({ ja: '名前で探す', en: 'Search by name' })}
                />
              </InputGroup>
            }
            data={MEMBERS}
            columns={COLUMNS}
            pagination={{ currentPage: 1, lastPage: 1, perPage: 20, total: 2 }}
            onPageChange={() => {}}
          />
        </div>
      </DocSection>

      <DocSection title={{ ja: '詳細', en: 'Details' }}>
        <SourcedRules items={DETAILS} />
        <dl className="max-w-2xl rounded-xl border px-6 py-3">
          {[
            { term: t({ ja: '名前', en: 'Name' }), value: 'Avery Adams' },
            {
              term: t({ ja: 'メールアドレス', en: 'Email' }),
              value: 'avery.adams@example.com',
            },
          ].map((row) => (
            <div
              key={row.term}
              className="grid gap-1 border-b py-3 last:border-b-0 sm:grid-cols-3 sm:gap-4"
            >
              <dt className="text-sm font-medium">{row.term}</dt>
              <dd className="text-sm sm:col-span-2">{row.value}</dd>
            </div>
          ))}
        </dl>
      </DocSection>

      <DocSection title={{ ja: 'コード', en: 'Code' }}>
        <Code>{CODE}</Code>
      </DocSection>
    </DocPage>
  )
}
