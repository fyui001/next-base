import { useState } from 'react'
import { LockIcon, UsersIcon } from 'lucide-react'
import DataTable, {
  type DataTableColumnDef,
} from '@/components/common/DataTable'
import { PageNotFound } from '@/components/states/PageNotFound'
import { ServiceProblem } from '@/components/states/ServiceProblem'
import { Button } from '@/components/ui/button'
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from '@/components/ui/empty'
import { Spinner } from '@/components/ui/spinner'
import {
  Code,
  DocPage,
  DocSection,
  Example,
  Examples,
  SourcedRules,
  useT,
  type SourcedRule,
  type Text,
} from '../docs/DocKit'

const CARBON_EMPTY = {
  label: 'Carbon Design System — Empty states',
  href: 'https://carbondesignsystem.com/patterns/empty-states-pattern/',
}
const CARBON_TABLE = {
  label: 'Carbon Design System — Data table usage',
  href: 'https://carbondesignsystem.com/components/data-table/usage/',
}
const NNG_SKELETON = {
  label: 'Nielsen Norman Group — Skeleton screens',
  href: 'https://www.nngroup.com/articles/skeleton-screens/',
}
const GOV_UK_PROBLEM = {
  label: 'GOV.UK Design System — There is a problem with the service pages',
  href: 'https://design-system.service.gov.uk/patterns/problem-with-the-service-pages/',
}
const GOV_UK_NOT_FOUND = {
  label: 'GOV.UK Design System — Page not found pages',
  href: 'https://design-system.service.gov.uk/patterns/page-not-found-pages/',
}
const NEXT_ERROR = {
  label: 'Next.js — error.js',
  href: 'https://nextjs.org/docs/app/api-reference/file-conventions/error',
}

const EMPTY: SourcedRule[] = [
  {
    text: {
      ja: '空のときは、ふだん中身が出る部品(表など)の場所に Empty を置きます。表なら DataTable の empty に渡します。',
      en: 'When there is nothing to show, put an Empty where the content would be. For a table, pass it in DataTable’s empty.',
    },
    source: CARBON_EMPTY,
  },
  {
    text: {
      ja: 'まだ 1 件も無いときは、次にできることを書き、文の下に主のボタンを置きます。',
      en: 'When nothing has been added yet, say what people can do next and put the main button under the text.',
    },
    source: CARBON_EMPTY,
  },
  {
    text: {
      ja: '検索や絞り込みで 0 件のときは、検索や絞り込みを変えるよう促します。',
      en: 'When a search or filter finds nothing, suggest changing the search or the filters.',
    },
    source: CARBON_EMPTY,
  },
  {
    text: {
      ja: '権限が無くて見られないときは、そう書き、権限を頼む方法を示します。',
      en: 'When people do not have access, say so and tell them how to ask for it.',
    },
    source: CARBON_EMPTY,
  },
]

const LOADING: SourcedRule[] = [
  {
    text: {
      ja: '1 秒より早く終わる読み込みには、何も出しません。印は animate-appear-after-1s の中に置きます。',
      en: 'Show nothing for a load that ends within one second. Put the indicator inside animate-appear-after-1s.',
    },
    source: NNG_SKELETON,
  },
  {
    text: {
      ja: '表やページの読み込みは、回る印ではなく骨組み(Skeleton)で見せます。DataTable は loading で自分で骨組みを出します。',
      en: 'Show the loading of a table or a page with a skeleton, not a spinner. DataTable draws its own skeleton when loading is set.',
    },
    source: CARBON_TABLE,
  },
  {
    text: {
      ja: '10 秒を超えそうな処理には、骨組みではなく進み具合(Progress)を出します。',
      en: 'For work that may take longer than 10 seconds, show progress (Progress) instead of a skeleton.',
    },
    source: NNG_SKELETON,
  },
]

const ERRORS: SourcedRule[] = [
  {
    text: {
      ja: 'サービスの不具合のページは、見出しを「Sorry, there is a problem with the service」、本文を「Try again later.」にします。500 などの番号や技術用語は出しません。',
      en: 'A page for a problem with the service has the heading “Sorry, there is a problem with the service” and the text “Try again later.” Do not show codes such as 500 or technical words.',
    },
    source: GOV_UK_PROBLEM,
  },
  {
    text: {
      ja: '不具合のページには、同じ場所をもう一度読み込むボタンを置きます(error.js の retry)。',
      en: 'Give the problem page a button that loads the same part again (retry in error.js).',
    },
    source: NEXT_ERROR,
  },
  {
    text: {
      ja: 'ページが無いときは、見出しを「Page not found」にし、アドレスを確かめるよう書きます。404 の番号や「Oops」のような軽い言葉は使いません。',
      en: 'When a page does not exist, use the heading “Page not found” and ask people to check the address. Do not show 404 or use light words such as “oops”.',
    },
    source: GOV_UK_NOT_FOUND,
  },
]

interface Member {
  name: string
  role: string
}

const MEMBERS: Member[] = [
  { name: 'Avery Adams', role: 'Admin' },
  { name: 'Blair Brooks', role: 'Editor' },
  { name: 'Casey Cole', role: 'Viewer' },
]

const COLUMNS: DataTableColumnDef<Member>[] = [
  { accessorKey: 'name', header: 'Name' },
  { accessorKey: 'role', header: 'Role' },
]

const LOAD_MS = 3000

function LoadingDemo() {
  const t = useT()
  const [loading, setLoading] = useState(false)

  function load() {
    setLoading(true)
    setTimeout(() => setLoading(false), LOAD_MS)
  }

  return (
    <div className="flex flex-col items-start gap-3">
      <Button variant="outline" onClick={load} disabled={loading}>
        {t({ ja: '3 秒かけて読み込む', en: 'Load for 3 seconds' })}
      </Button>
      <div className="flex h-64 w-full flex-col">
        <DataTable
          title="Members"
          data={MEMBERS}
          columns={COLUMNS}
          loading={loading}
        />
      </div>
    </div>
  )
}

function EmptyBox({
  icon,
  title,
  body,
  action,
}: {
  icon: React.ReactNode
  title: Text
  body: Text
  action?: Text
}) {
  const t = useT()
  return (
    <Empty className="border">
      <EmptyHeader>
        <EmptyMedia variant="icon">{icon}</EmptyMedia>
        <EmptyTitle>{t(title)}</EmptyTitle>
        <EmptyDescription>{t(body)}</EmptyDescription>
      </EmptyHeader>
      {action && (
        <EmptyContent>
          <Button>{t(action)}</Button>
        </EmptyContent>
      )}
    </Empty>
  )
}

const CODE = `app/(app)/users/(list)/loading.tsx   the skeleton while /users loads
app/(app)/error.tsx           ServiceProblem with retry
app/not-found.tsx             PageNotFound

<DataTable loading={pending} empty={<Empty>…</Empty>} … />

<div className="animate-appear-after-1s">
  <Skeleton className="h-8 w-72" />
</div>`

export function StatesGuide() {
  const t = useT()
  return (
    <DocPage
      title={{ ja: '状態', en: 'States' }}
      lead={{
        ja: '中身が無いとき、読み込んでいるとき、うまくいかなかったときの見せ方です。',
        en: 'What to show when there is nothing yet, while something loads, and when something goes wrong.',
      }}
    >
      <DocSection title={{ ja: '空のとき', en: 'Empty' }}>
        <SourcedRules items={EMPTY} />
        <div className="grid gap-4 md:grid-cols-2">
          <EmptyBox
            icon={<UsersIcon />}
            title={{ ja: 'メンバーはまだいません', en: 'No members yet' }}
            body={{
              ja: 'このプロジェクトで一緒に作業する人を招待します。',
              en: 'Invite the people who will work on this project with you.',
            }}
            action={{ ja: 'メンバーを招待', en: 'Invite members' }}
          />
          <EmptyBox
            icon={<LockIcon />}
            title={{
              ja: '請求の画面を見る権限がありません',
              en: 'You do not have access to billing',
            }}
            body={{
              ja: 'ワークスペースの管理者に、請求の役割を付けるよう頼んでください。',
              en: 'Ask a workspace admin to give you the Billing role.',
            }}
          />
        </div>
        <p className="text-sm text-muted-foreground">
          {t({
            ja: '検索で 0 件のときの見本は、Pages/Users の NoResults にあります。',
            en: 'For a search that finds nothing, see NoResults under Pages/Users.',
          })}
        </p>
      </DocSection>

      <DocSection title={{ ja: '読み込み中', en: 'Loading' }}>
        <SourcedRules items={LOADING} />
        <LoadingDemo />
      </DocSection>

      <DocSection title={{ ja: 'うまくいかなかったとき', en: 'Errors' }}>
        <SourcedRules items={ERRORS} />
      </DocSection>

      <DocSection title={{ ja: 'よい例とよくない例', en: 'Do and don’t' }}>
        <Examples>
          <Example
            kind="do"
            source={CARBON_TABLE}
            caption={{
              ja: '表の読み込みは、表の形のまま骨組みで見せます。',
              en: 'Show a table loading as a skeleton in the shape of the table.',
            }}
          >
            <div className="flex h-56 w-full flex-col">
              <DataTable title="Members" data={[]} columns={COLUMNS} loading />
            </div>
          </Example>
          <Example
            kind="dont"
            source={CARBON_TABLE}
            caption={{
              ja: '表の場所に回る印だけを出しません。',
              en: 'Do not show only a spinner in place of the table.',
            }}
          >
            <Spinner className="size-6" />
          </Example>
          <Example
            kind="do"
            source={GOV_UK_NOT_FOUND}
            caption={{
              ja: '何が起きたかと、次にすることだけを書きます。',
              en: 'Say what happened and what to do next, nothing more.',
            }}
          >
            <PageNotFound home="#" />
          </Example>
          <Example
            kind="dont"
            source={GOV_UK_NOT_FOUND}
            caption={{
              ja: '番号や軽い言葉を見出しにしません。',
              en: 'Do not use a code or light words as the heading.',
            }}
          >
            <p className="font-heading text-2xl font-medium">Oops! 404 error</p>
          </Example>
          <Example
            kind="do"
            source={GOV_UK_PROBLEM}
            caption={{
              ja: '不具合は決まった見出しと文で伝えます。',
              en: 'Report a problem with the set heading and text.',
            }}
          >
            <ServiceProblem onRetry={() => {}} />
          </Example>
          <Example
            kind="dont"
            source={GOV_UK_PROBLEM}
            caption={{
              ja: 'サーバーの番号や技術用語を見せません。',
              en: 'Do not show server codes or technical words.',
            }}
          >
            <p className="text-base">500 Internal Server Error</p>
          </Example>
        </Examples>
      </DocSection>

      <DocSection title={{ ja: 'コード', en: 'Code' }}>
        <Code>{CODE}</Code>
      </DocSection>
    </DocPage>
  )
}
