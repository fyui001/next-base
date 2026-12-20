import { ChevronRightIcon, FileTextIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemMedia,
  ItemSeparator,
  ItemTitle,
} from '@/components/ui/item'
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
    ja: '1 つのものを、絵・名前・説明・操作の 1 行にまとめて見せるときに使います。ファイル、メンバー、設定の入口などです。',
    en: 'Use it to show one thing as a single row of picture, name, description and actions: a file, a member, an entry into settings.',
  },
  {
    ja: '列をそろえて見比べたい・並べ替えたいデータは DataTable を使います。Item の並びは列を持ちません。',
    en: 'For data people compare by column or sort, use DataTable. A list of items has no columns.',
  },
  {
    ja: '絵や本文を大きく見せる、まとまった内容には Card を使います。',
    en: 'For a larger block with a big picture or body text, use Card.',
  },
]

const PARTS: { name: string; use: Text }[] = [
  {
    name: 'Item',
    use: {
      ja: '1 行全体。variant(default・outline・muted)と size(default・sm・xs)を受けます。render に a を渡すと行全体がリンクになります',
      en: 'The whole row. Takes variant (default, outline, muted) and size (default, sm, xs). Pass an a through render to make the whole row a link',
    },
  },
  {
    name: 'ItemMedia',
    use: {
      ja: '左の絵。variant="icon" でアイコン、variant="image" で画像を角丸の四角に収めます',
      en: 'The picture on the left. variant="icon" for an icon; variant="image" fits a picture in a rounded square',
    },
  },
  {
    name: 'ItemContent',
    use: {
      ja: '名前と説明をまとめる箱。残りの幅を使います',
      en: 'Holds the title and description and takes the remaining width',
    },
  },
  {
    name: 'ItemTitle',
    use: {
      ja: '名前。長いと折り返して、全文が出ます',
      en: 'The name. A long one wraps and shows in full',
    },
  },
  {
    name: 'ItemDescription',
    use: {
      ja: '説明。2 行まで出て、あふれた分は「…」で切れます',
      en: 'The description. Up to two lines; the rest is cut off with “…”',
    },
  },
  {
    name: 'ItemActions',
    use: { ja: '右に置くボタンなど', en: 'Buttons and the like on the right' },
  },
  {
    name: 'ItemHeader / ItemFooter',
    use: {
      ja: '行の上と下に、幅いっぱいの段を足します',
      en: 'Add a full-width band above or below the row',
    },
  },
  {
    name: 'ItemGroup / ItemSeparator',
    use: {
      ja: 'Item の並びと、その間の線。ItemGroup は role="list" なので、中の各 Item を role="listitem" の要素で包みます',
      en: 'A list of items and the line between them. ItemGroup has role="list", so wrap each Item in an element with role="listitem"',
    },
  },
]

const KINDS: { name: string; use: Text }[] = [
  {
    name: 'default',
    use: {
      ja: '枠なし。並びの中で、区切りの線と組み合わせます',
      en: 'No border. Used in a list together with separators',
    },
  },
  {
    name: 'outline',
    use: {
      ja: '枠あり。1 つだけで置くとき',
      en: 'With a border. When it stands alone',
    },
  },
  {
    name: 'muted',
    use: {
      ja: '薄い背景。まわりから少し目立たせたいとき',
      en: 'A soft background. To set it slightly apart from its surroundings',
    },
  },
]

const WORDING: Text[] = [
  {
    ja: '名前は短く、1 行に収まるようにします。長い名前は折り返し、並べたときに行の高さがそろわなくなります。',
    en: 'Keep the title short enough for one line. A long title wraps, and rows in a list end up with uneven heights.',
  },
  {
    ja: '説明には、名前だけでは分からない情報を書きます(大きさ、更新した日、役割)。',
    en: 'The description adds what the title does not say: size, last update, role.',
  },
]

const A11Y: Text[] = [
  {
    ja: 'Item は div で、役割を持ちません。行全体を押せるようにするときは render={<a href="…" />} で a 要素にします。div に onClick を付けて押せるようにしません。',
    en: 'Item is a div with no role. To make the whole row clickable, render it as an a element with render={<a href="…" />}. Do not add onClick to the div.',
  },
  {
    ja: '行全体がリンクのときは、中にボタンやリンクを置きません。入れ子の操作はキーボードで届きません。',
    en: 'When the whole row is a link, do not put buttons or links inside it. Nested controls cannot be reached properly with the keyboard.',
  },
  {
    ja: 'ItemGroup は role="list" です。各 Item を role="listitem" の要素で包まないと、スクリーンリーダーが中身の無い一覧として読みます。包む要素に className="contents" を付けると、見た目は変わりません。',
    en: 'ItemGroup has role="list". Without an element with role="listitem" around each Item, screen readers announce an empty list. Adding className="contents" to that wrapper leaves the layout as it was.',
  },
  {
    ja: '説明は 2 行を超えると「…」で切れますが、読み上げでは全文が読まれます。見える人のために、切れた全文はほかの場所でも見られるようにします。',
    en: 'A description longer than two lines is cut off with “…” but still read in full by screen readers. For sighted people, make the full text available elsewhere.',
  },
]

const CODE = `import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemMedia,
  ItemTitle,
} from '@/components/ui/item'

<Item variant="outline">
  <ItemMedia variant="icon"><FileTextIcon /></ItemMedia>
  <ItemContent>
    <ItemTitle>Quarterly report</ItemTitle>
    <ItemDescription>PDF, 2.4 MB</ItemDescription>
  </ItemContent>
  <ItemActions>
    <Button variant="outline" size="sm">Download</Button>
  </ItemActions>
</Item>

<ItemGroup aria-label="Members">
  {members.map((member) => (
    <div key={member.id} role="listitem" className="contents">
      <Item size="sm">…</Item>
    </div>
  ))}
</ItemGroup>`

export function ItemGuide() {
  const t = useT()
  const members = [
    { name: 'Aiko Tanaka', role: t({ ja: 'オーナー', en: 'Owner' }) },
    { name: 'Ben Carter', role: t({ ja: '編集者', en: 'Editor' }) },
  ]
  return (
    <DocPage
      title={{ ja: 'アイテム', en: 'Item' }}
      lead={{
        ja: '1 つのものを、絵・名前・説明・操作の 1 行にまとめる部品です。',
        en: 'Shows one thing as a row of picture, name, description and actions.',
      }}
    >
      <DocSection title={{ ja: 'いつ使うか', en: 'When to use' }}>
        <Rules items={WHEN} />
      </DocSection>

      <DocSection
        title={{ ja: '部品', en: 'Parts' }}
        lead={{
          ja: 'Item の中に、要るものだけを並べます。',
          en: 'Place only the parts you need inside Item.',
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
        <div className="grid gap-4">
          <Item variant="outline">
            <ItemMedia variant="icon">
              <FileTextIcon />
            </ItemMedia>
            <ItemContent>
              <ItemTitle>
                {t({ ja: '四半期の報告書', en: 'Quarterly report' })}
              </ItemTitle>
              <ItemDescription>
                {t({
                  ja: 'PDF、2.4 MB、昨日更新',
                  en: 'PDF, 2.4 MB, updated yesterday',
                })}
              </ItemDescription>
            </ItemContent>
            <ItemActions>
              <Button variant="outline" size="sm">
                {t({ ja: 'ダウンロード', en: 'Download' })}
              </Button>
            </ItemActions>
          </Item>
          <Item variant="muted" render={<a href="#security" />}>
            <ItemContent>
              <ItemTitle>{t({ ja: 'セキュリティ', en: 'Security' })}</ItemTitle>
              <ItemDescription>
                {t({
                  ja: 'パスワード、2 段階のサインイン、ログイン中の端末',
                  en: 'Password, two-factor sign-in, sessions',
                })}
              </ItemDescription>
            </ItemContent>
            <ItemActions>
              <ChevronRightIcon className="size-4" aria-hidden />
            </ItemActions>
          </Item>
          <ItemGroup aria-label={t({ ja: 'メンバー', en: 'Members' })}>
            {members.map((member, index) => (
              <div key={member.name} role="listitem" className="contents">
                {index > 0 && <ItemSeparator />}
                <Item size="sm">
                  <ItemContent>
                    <ItemTitle>{member.name}</ItemTitle>
                    <ItemDescription>{member.role}</ItemDescription>
                  </ItemContent>
                  <ItemActions>
                    <Button variant="ghost" size="sm">
                      {t({ ja: '外す', en: 'Remove' })}
                    </Button>
                  </ItemActions>
                </Item>
              </div>
            ))}
          </ItemGroup>
        </div>
        <DocTable
          head={[
            { ja: 'variant', en: 'variant' },
            { ja: '使う場面', en: 'Use for' },
          ]}
        >
          {KINDS.map((kind) => (
            <tr key={kind.name}>
              <td>
                <TokenName>{kind.name}</TokenName>
              </td>
              <td>{t(kind.use)}</td>
            </tr>
          ))}
        </DocTable>
      </DocSection>

      <DocSection title={{ ja: 'よい例とよくない例', en: 'Do and don’t' }}>
        <Examples>
          <Example
            kind="do"
            caption={{
              ja: '行全体を押せるようにするときは、a 要素にします。',
              en: 'To make the whole row clickable, make it an a element.',
            }}
          >
            <Item variant="outline" render={<a href="#billing" />}>
              <ItemContent>
                <ItemTitle>{t({ ja: '請求', en: 'Billing' })}</ItemTitle>
              </ItemContent>
              <ItemActions>
                <ChevronRightIcon className="size-4" aria-hidden />
              </ItemActions>
            </Item>
          </Example>
          <Example
            kind="dont"
            caption={{
              ja: '名前に長い文を入れると折り返して、ほかの行と高さがそろわず、一覧が読みにくくなります。',
              en: 'A long sentence as the title wraps, so the row no longer matches the others and the list is harder to scan.',
            }}
          >
            <Item variant="outline" className="max-w-60">
              <ItemContent>
                <ItemTitle>
                  {t({
                    ja: '請求書の送り先と支払い方法と領収書の宛名の設定',
                    en: 'Settings for invoice recipients, payment methods and receipt names',
                  })}
                </ItemTitle>
              </ItemContent>
            </Item>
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
