import { CircleCheck, Info, TriangleAlert } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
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

type Variant =
  'default' | 'secondary' | 'destructive' | 'outline' | 'ghost' | 'link'

const VARIANTS: { variant: Variant; label: Text; use: Text }[] = [
  {
    variant: 'default',
    label: { ja: '新着', en: 'New' },
    use: {
      ja: '画面の中でいちばん目立たせたいラベル。数を絞ります',
      en: 'The label that should stand out most. Use it sparingly',
    },
  },
  {
    variant: 'secondary',
    label: { ja: '12 件', en: '12 items' },
    use: {
      ja: '件数や種別など、ふつうのラベル。迷ったらこれです',
      en: 'Ordinary labels such as counts and categories. The default choice',
    },
  },
  {
    variant: 'destructive',
    label: { ja: '失敗', en: 'Failed' },
    use: {
      ja: 'エラーと失敗',
      en: 'Errors and failures',
    },
  },
  {
    variant: 'outline',
    label: { ja: '下書き', en: 'Draft' },
    use: {
      ja: '目立たせなくてよい補足。枠の線だけが付きます',
      en: 'Quiet, supplementary labels. Only an outline is drawn',
    },
  },
  {
    variant: 'ghost',
    label: { ja: '任意', en: 'Optional' },
    use: {
      ja: '地も枠もないラベル。カーソルを載せると地の色が付きます',
      en: 'A label with no fill and no outline. A fill appears on hover',
    },
  },
  {
    variant: 'link',
    label: { ja: '詳細', en: 'Details' },
    use: {
      ja: 'リンクの見た目のラベル。render にリンクを渡して使います',
      en: 'A label that looks like a link. Pass a link to render',
    },
  },
]

type Status = 'success' | 'warning' | 'info'

const STATUS_CLASS: Record<Status, string> = {
  success: 'border-transparent bg-success text-success-foreground',
  warning: 'border-transparent bg-warning text-warning-foreground',
  info: 'border-transparent bg-info text-info-foreground',
}

const STATUSES: { status: Status; label: Text; use: Text }[] = [
  {
    status: 'success',
    label: { ja: '有効', en: 'Active' },
    use: { ja: 'うまくいった、有効', en: 'Succeeded, active' },
  },
  {
    status: 'warning',
    label: { ja: '停止中', en: 'Suspended' },
    use: {
      ja: '注意が要る、止まっている',
      en: 'Needs attention, suspended',
    },
  },
  {
    status: 'info',
    label: { ja: '招待中', en: 'Invited' },
    use: { ja: '知らせ、処理の途中', en: 'Informational, in progress' },
  },
]

const WHEN: Text[] = [
  {
    ja: '状態・種別・件数のような短い情報を、行や見出しの横に添えるときに使います。',
    en: 'Use a badge to attach a short piece of information, such as a state, a category or a count, to a row or a heading.',
  },
  {
    ja: 'Badge は押すものではありません。押してその場で何かをするなら Button を使います。',
    en: 'A badge is not pressed. Use Button when pressing it should do something in place.',
  },
  {
    ja: '別のページへ移るラベルにするときは、render にリンクを渡します。',
    en: 'To make a badge that goes to another page, pass a link to render.',
  },
  {
    ja: '操作の結果を知らせるときは、Badge ではなく Sonner のトーストを使います。',
    en: 'To report the result of an action, use a Sonner toast, not a badge.',
  },
]

const STATUS_RULES: Text[] = [
  {
    ja: '状態を色だけで伝えません。言葉を必ず書き、必要ならアイコンも添えます。色の見分けがつかない人にも伝わるようにするためです。',
    en: 'Never report a state by color alone. Always write the word, and add an icon when it helps, so it also reaches people who cannot tell the colors apart.',
  },
  {
    ja: '状態の色には専用の variant がありません。className で地の色と字の色を組にして渡します(bg-success と text-success-foreground)。',
    en: 'The status colors have no variant of their own. Pass the fill and its text color together through className (bg-success with text-success-foreground).',
  },
  {
    ja: 'エラーと失敗には variant="destructive" を使います。',
    en: 'Use variant="destructive" for errors and failures.',
  },
  {
    ja: '同じ状態には、どの画面でも同じ色と同じ言葉を使います。',
    en: 'Give the same state the same color and the same word on every screen.',
  },
]

const WORDING: Text[] = [
  {
    ja: '名詞か、状態を表す短い語で書きます。「有効」「下書き」「3 件」のように書き、文にはしません。',
    en: 'Write a noun or a short word for the state: “Active”, “Draft”, “3 items”. Do not write a sentence.',
  },
  {
    ja: 'Badge の字は折り返しません。長い説明は Badge の外に文で書きます。',
    en: 'Badge text does not wrap. Put longer explanations outside the badge as a sentence.',
  },
  {
    ja: '英語は文頭だけ大文字にします(In review)。',
    en: 'Use sentence case in English (In review).',
  },
]

const A11Y: Text[] = [
  {
    ja: 'Badge は span で、役割を持ちません。中の字がそのまま読み上げられます。',
    en: 'A badge is a span with no role. Its text is read as it is.',
  },
  {
    ja: '色の意味は読み上げに伝わりません。状態は必ず言葉で書きます。',
    en: 'The meaning of a color does not reach a screen reader. Always write the state in words.',
  },
  {
    ja: '表示したあとで中身を変えても、変わったことは自動では読み上げられません。',
    en: 'Changing a badge after it is shown is not announced automatically.',
  },
  {
    ja: 'render でリンクにした Badge は Tab で移れて、フォーカスの輪が出ます。',
    en: 'A badge rendered as a link is reached with Tab and shows a focus ring.',
  },
]

const CODE = `import { CircleCheck } from 'lucide-react'
import Link from 'next/link'
import { Badge } from '@/components/ui/badge'

<Badge variant="secondary">12 items</Badge>

<Badge variant="destructive">Failed</Badge>

<Badge className="border-transparent bg-success text-success-foreground">
  <CircleCheck data-icon="inline-start" />
  Active
</Badge>

<Badge variant="outline" render={<Link href="/drafts" />}>
  Draft
</Badge>`

export function BadgeGuide() {
  const t = useT()
  return (
    <DocPage
      title={{ ja: 'バッジ', en: 'Badge' }}
      lead={{
        ja: '状態や種別、件数を短い言葉で添える部品です。',
        en: 'A short label for a state, a category or a count.',
      }}
    >
      <DocSection title={{ ja: 'いつ使うか', en: 'When to use' }}>
        <Rules items={WHEN} />
      </DocSection>

      <DocSection
        title={{ ja: '種類', en: 'Variants' }}
        lead={{
          ja: '種類は、どれだけ目立たせたいかで選びます。',
          en: 'Pick a variant by how much the label should stand out.',
        }}
      >
        <DocTable
          head={[
            { ja: '見本', en: 'Sample' },
            { ja: 'variant', en: 'variant' },
            { ja: '使いどころ', en: 'Use' },
          ]}
        >
          {VARIANTS.map((item) => (
            <tr key={item.variant}>
              <td>
                <Badge variant={item.variant}>{t(item.label)}</Badge>
              </td>
              <td>
                <TokenName>{item.variant}</TokenName>
              </td>
              <td>{t(item.use)}</td>
            </tr>
          ))}
        </DocTable>
      </DocSection>

      <DocSection
        title={{ ja: '状態の色', en: 'Status colors' }}
        lead={{
          ja: '結果や状態を伝える色です。色の役割は Foundations の「色」にあります。',
          en: 'Colors that report a result or a state. Foundations / Color lists the role of each.',
        }}
      >
        <DocTable
          head={[
            { ja: '見本', en: 'Sample' },
            { ja: '色', en: 'Color' },
            { ja: '使いどころ', en: 'Use' },
          ]}
        >
          {STATUSES.map((item) => (
            <tr key={item.status}>
              <td>
                <Badge className={STATUS_CLASS[item.status]}>
                  {t(item.label)}
                </Badge>
              </td>
              <td>
                <TokenName>{item.status}</TokenName>
              </td>
              <td>{t(item.use)}</td>
            </tr>
          ))}
        </DocTable>
        <Rules items={STATUS_RULES} />
      </DocSection>

      <DocSection title={{ ja: 'よい例とよくない例', en: 'Do and don’t' }}>
        <Examples>
          <Example
            kind="do"
            source={{
              label: 'WCAG 2.2 — Understanding Use of Color',
              href: 'https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html',
            }}
            caption={{
              ja: '状態は言葉で書き、色とアイコンはそれを補います。',
              en: 'The word states it; the color and the icon support it.',
            }}
          >
            <Badge className={STATUS_CLASS.success}>
              <CircleCheck data-icon="inline-start" />
              {t({ ja: '有効', en: 'Active' })}
            </Badge>
            <Badge className={STATUS_CLASS.warning}>
              <TriangleAlert data-icon="inline-start" />
              {t({ ja: '停止中', en: 'Suspended' })}
            </Badge>
            <Badge className={STATUS_CLASS.info}>
              <Info data-icon="inline-start" />
              {t({ ja: '招待中', en: 'Invited' })}
            </Badge>
          </Example>
          <Example
            kind="dont"
            source={{
              label: 'WCAG 2.2 — Understanding Use of Color',
              href: 'https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html',
            }}
            caption={{
              ja: '名前に色を付けただけでは、どの色がどの状態か分かりません。',
              en: 'Coloring a name alone does not say which color means which state.',
            }}
          >
            <Badge className={STATUS_CLASS.success}>
              {t({ ja: '佐藤', en: 'Sato' })}
            </Badge>
            <Badge className={STATUS_CLASS.warning}>
              {t({ ja: '鈴木', en: 'Suzuki' })}
            </Badge>
            <Badge className={STATUS_CLASS.info}>
              {t({ ja: '高橋', en: 'Takahashi' })}
            </Badge>
          </Example>
          <Example
            kind="do"
            source={{
              label: 'Atlassian Design — Lozenge',
              href: 'https://atlassian.design/components/lozenge/usage',
            }}
            caption={{
              ja: 'ラベルは短くします。',
              en: 'Keep the label short.',
            }}
          >
            <Badge variant="outline">{t({ ja: '下書き', en: 'Draft' })}</Badge>
            <Badge variant="secondary">
              {t({ ja: '公開中', en: 'Published' })}
            </Badge>
          </Example>
          <Example
            kind="dont"
            source={{
              label: 'Atlassian Design — Lozenge',
              href: 'https://atlassian.design/components/lozenge/usage',
            }}
            caption={{
              ja: '長いラベルは使いません。',
              en: 'Do not use a long label.',
            }}
          >
            <Badge variant="outline">
              {t({
                ja: 'この記事はまだ公開されていません',
                en: 'This article has not been published yet',
              })}
            </Badge>
          </Example>
          <Example
            kind="do"
            source={{
              label: 'Carbon Design System — Status indicators',
              href: 'https://carbondesignsystem.com/patterns/status-indicator-pattern/',
            }}
            caption={{
              ja: '赤はエラーに使います。',
              en: 'Use red for errors.',
            }}
          >
            <Badge variant="destructive">
              {t({ ja: '送信に失敗', en: 'Send failed' })}
            </Badge>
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
