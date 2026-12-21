import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from '@/components/ui/pagination'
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
    ja: '長い一覧をページに分け、ページの間を行き来してもらうときに使います。各ページが自分の URL を持つ一覧に向きます(記事の一覧、検索結果、カードの格子)。',
    en: 'Use it to split a long collection into pages and move between them. It suits collections where every page has its own URL: article lists, search results, card grids.',
  },
  {
    ja: '中身はリンク(a 要素)です。新しいタブで開けて、検索エンジンもたどれます。',
    en: 'Every page is a link (an a element), so it can be opened in a new tab and followed by search engines.',
  },
  {
    ja: 'DataTable で出す表には Pagination を置きません。DataTable の下の段に、件数・1 ページの件数・前後のボタン・「現在 / 全体」がすでにあり、onPageChange と onPageSizeChange で URL を変えます。',
    en: 'Do not add Pagination to a table drawn with DataTable. Its footer already has the total, rows per page, previous and next buttons and “current / last”, and changes the URL through onPageChange and onPageSizeChange.',
  },
  {
    ja: 'ページ番号を選んで飛びたい一覧や、表ではない一覧では Pagination を使います。前後に 1 ページずつ進めば足りる表では DataTable の下の段を使います。',
    en: 'Use Pagination when people jump to a page number, or when the collection is not a table. For a table that is read one page after another, use the DataTable footer.',
  },
  {
    ja: '読み進めるうちに続きが足されていく一覧(タイムラインなど)にはページを分けず、「もっと見る」のボタンを使います。',
    en: 'For a feed that grows as people read (a timeline, for example), do not paginate; use a “Show more” button.',
  },
]

const COMPARE: Text[] = [
  {
    ja: 'Pagination は表ではない一覧の下に置きます。DataTable の下の段は、DataTable に pagination と onPageChange を渡すと自動で出ます。',
    en: 'Pagination goes below a collection that is not a table. The DataTable footer appears by itself when DataTable is given pagination and onPageChange.',
  },
  {
    ja: 'Pagination はページ番号のリンクで、href で移ります。DataTable の下の段は前後のボタンで、onPageChange を呼びます。',
    en: 'Pagination is a row of links to page numbers and moves by href. The DataTable footer has previous and next buttons that call onPageChange.',
  },
  {
    ja: 'ページ番号へ直接飛べるのは Pagination だけです。1 ページの件数を選べるのは DataTable の下の段だけです。',
    en: 'Only Pagination jumps straight to a page number. Only the DataTable footer lets people choose rows per page.',
  },
]

const PARTS: { name: string; use: Text }[] = [
  {
    name: 'Pagination',
    use: {
      ja: '全体。nav 要素です。既定の読み上げ名は "pagination" なので、aria-label で画面の言葉を渡します',
      en: 'The whole control, a nav element. Its spoken name is "pagination" by default; pass the screen’s language with aria-label',
    },
  },
  {
    name: 'PaginationContent',
    use: { ja: '項目を並べる ul', en: 'The ul that lines up the items' },
  },
  {
    name: 'PaginationItem',
    use: { ja: '項目 1 つを包む li', en: 'The li around one item' },
  },
  {
    name: 'PaginationLink',
    use: {
      ja: 'ページ番号のリンク。isActive で今のページになり、aria-current="page" が付きます',
      en: 'A link to a page number. isActive marks the current page and sets aria-current="page"',
    },
  },
  {
    name: 'PaginationPrevious / PaginationNext',
    use: {
      ja: '前後のリンク。見える文字は text(既定 Previous / Next)、読み上げ名は aria-label(既定 Go to previous page / Go to next page)。電話の幅では文字が隠れ、矢印だけになります',
      en: 'Previous and next links. The visible words come from text (default Previous / Next), the spoken name from aria-label (default Go to previous page / Go to next page). At phone width the words hide and only the arrow shows',
    },
  },
  {
    name: 'PaginationEllipsis',
    use: {
      ja: '省いたページの印。読み上げからは隠れています',
      en: 'Marks skipped pages. It is hidden from screen readers',
    },
  },
]

const STATES: { name: string; look: Text }[] = [
  {
    name: 'aria-current="page"',
    look: {
      ja: '今のページ。枠の付いた形になります',
      en: 'The current page. It takes the outlined look',
    },
  },
  {
    name: 'aria-disabled="true"',
    look: {
      ja: '最初と最後のページで前後のリンクを止めるとき。薄くなり押せません。href を外し、role="link" を付けると Tab でも止まりません',
      en: 'For the previous or next link on the first or last page. It fades and cannot be pressed. Remove href and add role="link"; Tab then skips it',
    },
  },
  {
    name: 'focus-visible',
    look: {
      ja: 'キーボードで移ると輪が出ます',
      en: 'Reached with the keyboard, it gets a ring',
    },
  },
]

const WORDING: Text[] = [
  {
    ja: '前後のリンクは「前のページ」「次のページ」と書き、text と aria-label の両方に渡します。読み上げ名には見えている文字をそのまま含めます。',
    en: 'Write the previous and next links as “Previous page” and “Next page” and pass the words to both text and aria-label. The spoken name must contain the visible words.',
  },
  {
    ja: '番号は、最初・最後・今のページとその前後だけを出し、間は省きます。並べすぎると電話の幅で折り返します。',
    en: 'Show the first, the last, and the current page with its neighbours; skip the rest. Too many numbers wrap at phone width.',
  },
]

const A11Y: Text[] = [
  {
    ja: 'nav 要素なので、ランドマークとして飛べます。同じ画面に nav が複数あるなら、aria-label で区別します(「ページ送り」)。',
    en: 'It is a nav element, so it is a landmark people can jump to. With several navs on a page, tell them apart with aria-label: “Pagination”.',
  },
  {
    ja: 'Tab で前から順にリンクを移り、Enter で開きます。今のページは aria-current="page" で伝わります。',
    en: 'Tab moves through the links in order and Enter opens one. The current page is reported through aria-current="page".',
  },
  {
    ja: '番号だけのリンクは「5」と読まれます。nav の名前と合わせて意味が伝わるので、nav に名前を付けます。',
    en: 'A number-only link is read as “5”. It makes sense together with the nav’s name, so name the nav.',
  },
  {
    ja: 'ページを移ったら、一覧の先頭へ戻って見えるようにします。',
    en: 'After moving to another page, bring the top of the collection into view.',
  },
]

const CODE = `import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from '@/components/ui/pagination'

<Pagination aria-label="ページ送り">
  <PaginationContent>
    <PaginationItem>
      <PaginationPrevious href="?page=4" text="前のページ" aria-label="前のページ" />
    </PaginationItem>
    <PaginationItem>
      <PaginationLink href="?page=1">1</PaginationLink>
    </PaginationItem>
    <PaginationItem>
      <PaginationEllipsis />
    </PaginationItem>
    <PaginationItem>
      <PaginationLink href="?page=5" isActive>5</PaginationLink>
    </PaginationItem>
    <PaginationItem>
      <PaginationNext href="?page=6" text="次のページ" aria-label="次のページ" />
    </PaginationItem>
  </PaginationContent>
</Pagination>`

function Pages({
  current,
  pages,
  last,
  label,
}: {
  current: number
  pages: number[]
  last: number
  label: Text
}) {
  const t = useT()
  const previous = t({ ja: '前のページ', en: 'Previous page' })
  const next = t({ ja: '次のページ', en: 'Next page' })
  return (
    <Pagination aria-label={t(label)}>
      <PaginationContent>
        <PaginationItem>
          {current > 1 ? (
            <PaginationPrevious
              href="#"
              text={previous}
              aria-label={previous}
            />
          ) : (
            <PaginationPrevious
              role="link"
              aria-disabled="true"
              text={previous}
              aria-label={previous}
            />
          )}
        </PaginationItem>
        {pages.flatMap((page, index) => [
          ...(index > 0 && page - pages[index - 1] > 1
            ? [
                <PaginationItem key={`gap-${page}`}>
                  <PaginationEllipsis />
                </PaginationItem>,
              ]
            : []),
          <PaginationItem key={page}>
            <PaginationLink href="#" isActive={page === current}>
              {page}
            </PaginationLink>
          </PaginationItem>,
        ])}
        <PaginationItem>
          {current < last ? (
            <PaginationNext href="#" text={next} aria-label={next} />
          ) : (
            <PaginationNext
              role="link"
              aria-disabled="true"
              text={next}
              aria-label={next}
            />
          )}
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  )
}

export function PaginationGuide() {
  const t = useT()
  return (
    <DocPage
      title={{ ja: 'ページ送り', en: 'Pagination' }}
      lead={{
        ja: '長い一覧をページに分けたとき、ページの間を移るためのリンクの並びです。',
        en: 'A row of links for moving between the pages of a long collection.',
      }}
    >
      <DocSection title={{ ja: 'いつ使うか', en: 'When to use' }}>
        <Rules items={WHEN} />
      </DocSection>

      <DocSection
        title={{
          ja: 'DataTable の下の段との違い',
          en: 'How it differs from the DataTable footer',
        }}
      >
        <Rules items={COMPARE} />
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
        <div className="flex flex-col items-start gap-6">
          <Pages
            current={2}
            pages={[1, 2, 3]}
            last={3}
            label={{ ja: 'ページが少ないとき', en: 'Few pages' }}
          />
          <Pages
            current={5}
            pages={[1, 4, 5, 6, 10]}
            last={10}
            label={{ ja: 'ページが多いとき', en: 'Many pages' }}
          />
        </div>
      </DocSection>

      <DocSection title={{ ja: '状態', en: 'States' }}>
        <div className="flex flex-col items-start gap-6">
          <Pages
            current={1}
            pages={[1, 2, 10]}
            last={10}
            label={{ ja: '最初のページ', en: 'First page' }}
          />
          <Pages
            current={10}
            pages={[1, 9, 10]}
            last={10}
            label={{ ja: '最後のページ', en: 'Last page' }}
          />
        </div>
        <DocTable
          head={[
            { ja: '属性', en: 'Attribute' },
            { ja: '見た目', en: 'Look' },
          ]}
        >
          {STATES.map((state) => (
            <tr key={state.name}>
              <td>
                <TokenName>{state.name}</TokenName>
              </td>
              <td>{t(state.look)}</td>
            </tr>
          ))}
        </DocTable>
      </DocSection>

      <DocSection title={{ ja: 'よい例とよくない例', en: 'Do and don’t' }}>
        <Examples>
          <Example
            kind="do"
            caption={{
              ja: '最初・最後・今のページとその前後だけを出します。',
              en: 'Show the first, the last, and the current page with its neighbours.',
            }}
            source={{
              label: 'GOV.UK Design System — Pagination',
              href: 'https://design-system.service.gov.uk/components/pagination/',
            }}
          >
            <Pages
              current={5}
              pages={[1, 4, 5, 6, 10]}
              last={10}
              label={{ ja: 'よい例のページ送り', en: 'Pagination, do' }}
            />
          </Example>
          <Example
            kind="dont"
            caption={{
              ja: '番号を全部並べると、横幅に収まりません。収まる数だけ出します。',
              en: 'Listing every number does not fit the width. Show only as many as fit.',
            }}
            source={{
              label: 'GOV.UK Design System — Pagination',
              href: 'https://design-system.service.gov.uk/components/pagination/',
            }}
          >
            <Pagination
              aria-label={t({
                ja: 'よくない例のページ送り',
                en: 'Pagination, don’t',
              })}
            >
              <PaginationContent className="flex-wrap">
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((page) => (
                  <PaginationItem key={page}>
                    <PaginationLink href="#" isActive={page === 5}>
                      {page}
                    </PaginationLink>
                  </PaginationItem>
                ))}
              </PaginationContent>
            </Pagination>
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
