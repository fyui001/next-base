import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area'
import { Separator } from '@/components/ui/separator'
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
    ja: 'ページの中の決まった高さや幅の枠に、入りきらない一覧や文を入れるときに使います。枠の中だけがスクロールします。',
    en: 'Use a scroll area for a list or text that does not fit in a box of fixed height or width inside the page. Only the box scrolls.',
  },
  {
    ja: 'ページ全体のスクロールには使いません。ブラウザのスクロールのままにします。',
    en: 'Do not use it for the scrolling of the whole page. Leave that to the browser.',
  },
  {
    ja: '表には DataTable を使います。見出しの固定と横スクロールを持っています。',
    en: 'Use DataTable for tables. It already keeps the header in place and scrolls sideways.',
  },
  {
    ja: '枠の中にさらに枠を入れて、二重にスクロールさせないようにします。',
    en: 'Avoid a scroll area inside another scroll area.',
  },
]

const PARTS: { name: string; use: Text }[] = [
  {
    name: 'ScrollArea',
    use: {
      ja: '枠。className で高さか幅を決めます。中身が入りきらないと、縦のスクロールバーが出ます',
      en: 'The box. Give it a height or a width with className. When the content does not fit, a vertical scrollbar appears',
    },
  },
  {
    name: 'ScrollBar',
    use: {
      ja: '横に流す中身のときに orientation="horizontal" で足します。縦のバーは ScrollArea が初めから持っています',
      en: 'Add one with orientation="horizontal" for content that runs sideways. ScrollArea already has the vertical one',
    },
  },
]

const WORDING: Text[] = [
  {
    ja: '枠の上に、何の一覧かが分かる見出しを置きます(「タグ」「通知」)。',
    en: 'Put a heading above the box that says what the list holds (“Tags”, “Notifications”).',
  },
  {
    ja: '中身が空のときは、空の枠を出さずに「まだありません」のような文を出します。',
    en: 'When there is nothing to show, show a sentence such as “Nothing yet” instead of an empty box.',
  },
]

const A11Y: Text[] = [
  {
    ja: '中身が入りきらないときだけ、枠に Tab で移れます。移ったあとは矢印キー、Page Up / Page Down、Home / End でスクロールします。入りきるときは Tab で止まりません。',
    en: 'The box can be reached with Tab only when its content overflows. Then the arrow keys, Page Up / Page Down and Home / End scroll it. When everything fits, Tab skips it.',
  },
  {
    ja: 'role="region" と aria-label を付けて、何の枠かを読み上げで伝えます。',
    en: 'Add role="region" and an aria-label so that screen readers say what the box holds.',
  },
  {
    ja: 'スクロールバーは飾りではなく、つまんで動かせます。中身はマウスのホイールや指でもスクロールします。',
    en: 'The scrollbar can be dragged. The content also scrolls with the mouse wheel or a finger.',
  },
]

const CODE = `import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area'

<ScrollArea role="region" aria-label="Tags" className="h-72 w-48 rounded-md border">
  <ul className="p-4">
    {tags.map((tag) => <li key={tag}>{tag}</li>)}
  </ul>
</ScrollArea>

<ScrollArea role="region" aria-label="Albums" className="w-96 whitespace-nowrap">
  <div className="flex w-max gap-4 p-4">
    {albums.map((album) => <AlbumCard key={album.id} album={album} />)}
  </div>
  <ScrollBar orientation="horizontal" />
</ScrollArea>`

function Lines({ count, label }: { count: number; label: string }) {
  return (
    <div className="p-4">
      {Array.from({ length: count }, (_, index) => (
        <div key={index}>
          <div className="text-sm">
            {label} {index + 1}
          </div>
          <Separator className="my-2" />
        </div>
      ))}
    </div>
  )
}

export function ScrollAreaGuide() {
  const t = useT()
  const notice = t({ ja: 'お知らせ', en: 'Notice' })
  return (
    <DocPage
      title={{ ja: 'スクロールエリア', en: 'Scroll area' }}
      lead={{
        ja: 'ページの中の枠だけをスクロールさせ、目立たないスクロールバーを付ける部品です。動きは Base UI の ScrollArea です。',
        en: 'A box inside the page that scrolls on its own, with an unobtrusive scrollbar. The behavior is Base UI’s ScrollArea.',
      }}
    >
      <DocSection title={{ ja: 'いつ使うか', en: 'When to use' }}>
        <Rules items={WHEN} />
      </DocSection>

      <DocSection title={{ ja: '部品', en: 'Parts' }}>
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
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          <div className="flex min-w-0 flex-col gap-2">
            <p className="text-sm font-medium">
              {t({ ja: '縦', en: 'Vertical' })}
            </p>
            <ScrollArea
              role="region"
              aria-label={t({ ja: '縦の例', en: 'Vertical example' })}
              className="h-48 rounded-md border"
            >
              <Lines count={20} label={notice} />
            </ScrollArea>
          </div>
          <div className="flex min-w-0 flex-col gap-2">
            <p className="text-sm font-medium">
              {t({ ja: '横', en: 'Horizontal' })}
            </p>
            <ScrollArea
              role="region"
              aria-label={t({ ja: '横の例', en: 'Horizontal example' })}
              className="rounded-md border whitespace-nowrap"
            >
              <div className="flex w-max gap-3 p-4">
                {Array.from({ length: 10 }, (_, index) => (
                  <div
                    key={index}
                    className="flex size-24 shrink-0 items-center justify-center rounded-md bg-muted text-sm"
                  >
                    {index + 1}
                  </div>
                ))}
              </div>
              <ScrollBar orientation="horizontal" />
            </ScrollArea>
          </div>
        </div>
      </DocSection>

      <DocSection title={{ ja: 'よい例とよくない例', en: 'Do and don’t' }}>
        <Examples>
          <Example
            kind="do"
            caption={{
              ja: '見出しを枠の外に置き、枠の高さを決めて、一覧だけをスクロールさせます。',
              en: 'Keep the heading outside the box, fix the height, and let only the list scroll.',
            }}
          >
            <div className="flex w-56 flex-col gap-2">
              <p className="text-sm font-medium">
                {t({ ja: '通知', en: 'Notifications' })}
              </p>
              <ScrollArea
                role="region"
                aria-label={t({ ja: '通知', en: 'Notifications' })}
                className="h-40 rounded-md border"
              >
                <Lines count={12} label={notice} />
              </ScrollArea>
            </div>
          </Example>
          <Example
            kind="dont"
            caption={{
              ja: '枠の中に枠を入れると、どちらがスクロールするのか分からなくなります。',
              en: 'A box inside a box makes it unclear which one scrolls.',
            }}
          >
            <ScrollArea
              role="region"
              aria-label={t({ ja: '外の枠', en: 'Outer box' })}
              className="h-40 w-56 rounded-md border"
            >
              <div className="p-3">
                <ScrollArea
                  role="region"
                  aria-label={t({ ja: '内の枠', en: 'Inner box' })}
                  className="h-24 rounded-md border"
                >
                  <Lines count={8} label={notice} />
                </ScrollArea>
                <Lines count={6} label={notice} />
              </div>
            </ScrollArea>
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
