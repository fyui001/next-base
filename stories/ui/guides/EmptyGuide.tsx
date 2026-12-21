import { FolderOpenIcon, SearchXIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from '@/components/ui/empty'
import {
  Code,
  DocPage,
  DocSection,
  DocTable,
  Example,
  Examples,
  Rules,
  TokenName,
  useT,
  type Text,
} from '../../docs/DocKit'

const WHEN: Text[] = [
  {
    ja: '一覧や検索結果に出すものが 1 つも無いときに、表や一覧の代わりに置きます。',
    en: 'Put it in place of a list or table when there is nothing to show, such as an empty list or a search with no results.',
  },
  {
    ja: 'まだ何も作っていない場合と、絞り込みで 0 件になった場合は、書く内容を分けます。前者は作り方を、後者は条件の外し方を案内します。',
    en: 'Write differently for “nothing created yet” and “filters matched nothing”: the first explains how to create, the second how to loosen the filters.',
  },
  {
    ja: '読み込み中は Skeleton か Spinner を使います。読み込みが終わる前に Empty を出しません。',
    en: 'While loading, use Skeleton or Spinner. Do not show Empty before loading has finished.',
  },
  {
    ja: '読み込みに失敗したときは Alert を使います。0 件と失敗を同じ見た目にしません。',
    en: 'When loading failed, use Alert. Do not make a failure look like an empty result.',
  },
]

const PARTS: { name: string; use: Text }[] = [
  {
    name: 'Empty',
    use: {
      ja: '全体。中身を中央に寄せます。className に border を足すと点線の枠になります',
      en: 'The whole area. It centers its content. Add border to className for a dashed outline',
    },
  },
  {
    name: 'EmptyHeader',
    use: {
      ja: '絵と見出しと説明をまとめる箱',
      en: 'Groups the media, the title and the description',
    },
  },
  {
    name: 'EmptyMedia',
    use: {
      ja: 'アイコンや絵。variant="icon" で、灰色の角丸の中にアイコンを置きます',
      en: 'An icon or picture. variant="icon" puts the icon on a rounded muted square',
    },
  },
  {
    name: 'EmptyTitle',
    use: {
      ja: '何が無いのかを書く見出し。初めは h2 です。ページの見出しの並びに合わせて render={<h3 />} のように替えます',
      en: 'The title that says what is missing. It is an h2 by default; change the level to fit the page’s headings with render={<h3 />}',
    },
  },
  {
    name: 'EmptyDescription',
    use: {
      ja: 'なぜ無いのかと、次にすること。リンクを置けます',
      en: 'Why it is empty and what to do next. It can hold a link',
    },
  },
  {
    name: 'EmptyContent',
    use: {
      ja: 'ボタンなど、次の操作を置く場所',
      en: 'Where the next action, such as a button, goes',
    },
  },
]

const WORDING: Text[] = [
  {
    ja: '見出しは「何が無いか」を具体的に書きます(「プロジェクトはまだありません」)。「データがありません」だけにしません。',
    en: 'The title names what is missing: “No projects yet”, not just “No data”.',
  },
  {
    ja: '検索で 0 件のときは、検索した言葉を見出しに入れます。',
    en: 'When a search finds nothing, put the search words in the title.',
  },
  {
    ja: 'ボタンは 1 つ、多くても 2 つにし、動詞で書きます(「プロジェクトを作る」)。',
    en: 'Offer one button, two at most, labelled with a verb: “Create project”.',
  },
]

const A11Y: Text[] = [
  {
    ja: 'EmptyTitle は見出し(初めは h2)として読まれます。ページの見出しの段に合わないときは render で段を替えます。',
    en: 'EmptyTitle is read as a heading (h2 by default). If that level does not fit the page, change it with render.',
  },
  {
    ja: 'アイコンは飾りです。意味は見出しと説明の言葉に書きます。',
    en: 'The icon is decoration. Put the meaning in the title and the description.',
  },
  {
    ja: '絞り込みを変えた結果として 0 件になったことを知らせたいときは、件数を role="status" の要素で伝えます。Empty には読み上げの仕組みはありません。',
    en: 'To announce that a filter change left nothing, report the count in an element with role="status". Empty itself announces nothing.',
  },
]

const CODE = `import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from '@/components/ui/empty'

<Empty className="border">
  <EmptyHeader>
    <EmptyMedia variant="icon">
      <FolderOpenIcon />
    </EmptyMedia>
    <EmptyTitle>No projects yet</EmptyTitle>
    <EmptyDescription>Create a project to start tracking work.</EmptyDescription>
  </EmptyHeader>
  <EmptyContent>
    <Button>Create project</Button>
  </EmptyContent>
</Empty>`

export function EmptyGuide() {
  const t = useT()
  return (
    <DocPage
      title={{ ja: '空の状態', en: 'Empty' }}
      lead={{
        ja: '出すものが 1 つも無いときに、そのことと次にすることを伝える部品です。',
        en: 'Shown when there is nothing to display; it says so and points to the next step.',
      }}
    >
      <DocSection title={{ ja: 'いつ使うか', en: 'When to use' }}>
        <Rules items={WHEN} />
      </DocSection>

      <DocSection
        title={{ ja: '部品', en: 'Parts' }}
        lead={{
          ja: 'Empty の中に、要るものだけを並べます。',
          en: 'Place only the parts you need inside Empty.',
        }}
      >
        <DocTable
          head={[
            { ja: '名前', en: 'Name' },
            { ja: '役目', en: 'Role' },
          ]}
        >
          {PARTS.map((part) => (
            <tr key={part.name}>
              <td>
                <TokenName>{part.name}</TokenName>
              </td>
              <td>{t(part.use)}</td>
            </tr>
          ))}
        </DocTable>
      </DocSection>

      <DocSection title={{ ja: '種類', en: 'Kinds' }}>
        <div className="grid gap-4 sm:grid-cols-2">
          <Empty className="border">
            <EmptyHeader>
              <EmptyMedia variant="icon">
                <FolderOpenIcon />
              </EmptyMedia>
              <EmptyTitle>
                {t({
                  ja: 'プロジェクトはまだありません',
                  en: 'No projects yet',
                })}
              </EmptyTitle>
              <EmptyDescription>
                {t({
                  ja: 'プロジェクトを作ると、ここに並びます。',
                  en: 'Projects you create are listed here.',
                })}
              </EmptyDescription>
            </EmptyHeader>
            <EmptyContent>
              <Button>
                {t({ ja: 'プロジェクトを作る', en: 'Create project' })}
              </Button>
            </EmptyContent>
          </Empty>
          <Empty className="border">
            <EmptyHeader>
              <EmptyMedia variant="icon">
                <SearchXIcon />
              </EmptyMedia>
              <EmptyTitle>
                {t({
                  ja: '「請求書 2024」に合うものはありません',
                  en: 'No results for “invoice 2024”',
                })}
              </EmptyTitle>
              <EmptyDescription>
                {t({
                  ja: '言葉を変えるか、絞り込みを外してください。',
                  en: 'Check the spelling, or remove a filter.',
                })}
              </EmptyDescription>
            </EmptyHeader>
            <EmptyContent>
              <Button variant="outline">
                {t({ ja: '絞り込みを外す', en: 'Clear filters' })}
              </Button>
            </EmptyContent>
          </Empty>
        </div>
      </DocSection>

      <DocSection title={{ ja: 'よい例とよくない例', en: 'Do and don’t' }}>
        <Examples>
          <Example
            kind="do"
            source={{
              label:
                'Nielsen Norman Group — Designing Empty States in Complex Applications',
              href: 'https://www.nngroup.com/articles/empty-state-interface-design/',
            }}
            caption={{
              ja: '何が無いかと、次にすることを書きます。',
              en: 'Say what is missing and what to do next.',
            }}
          >
            <Empty className="p-4">
              <EmptyHeader>
                <EmptyTitle>
                  {t({
                    ja: 'アーカイブは空です',
                    en: 'The archive is empty',
                  })}
                </EmptyTitle>
                <EmptyDescription>
                  {t({
                    ja: '受信トレイで「アーカイブ」を押すと、その項目がここに移ります。',
                    en: 'Press Archive on an item in the inbox to move it here.',
                  })}
                </EmptyDescription>
              </EmptyHeader>
              <EmptyContent>
                <Button variant="outline">
                  {t({ ja: '受信トレイを開く', en: 'Open inbox' })}
                </Button>
              </EmptyContent>
            </Empty>
          </Example>
          <Example
            kind="dont"
            source={{
              label:
                'Nielsen Norman Group — Designing Empty States in Complex Applications',
              href: 'https://www.nngroup.com/articles/empty-state-interface-design/',
            }}
            caption={{
              ja: '「データがありません」だけでは、何が無くて何をすればよいのか分かりません。',
              en: '“No data” alone says neither what is missing nor what to do.',
            }}
          >
            <Empty className="p-4">
              <EmptyHeader>
                <EmptyTitle>
                  {t({ ja: 'データがありません', en: 'No data' })}
                </EmptyTitle>
              </EmptyHeader>
            </Empty>
          </Example>
        </Examples>
      </DocSection>

      <DocSection title={{ ja: '文言', en: 'Wording' }}>
        <Rules items={WORDING} />
      </DocSection>

      <DocSection title={{ ja: 'アクセシビリティ', en: 'Accessibility' }}>
        <Rules items={A11Y} />
      </DocSection>

      <DocSection title={{ ja: 'コード', en: 'Code' }}>
        <Code>{CODE}</Code>
      </DocSection>
    </DocPage>
  )
}
