import { ChevronsUpDownIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible'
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
    ja: '1 つの場所を、ボタンで開いたり閉じたりするときに使います。補足の説明、残りの項目、細かい設定などです。',
    en: 'Use it to open and close one area with a button: extra explanation, the rest of a list, advanced settings.',
  },
  {
    ja: '見出しを並べて、それぞれを開閉するなら Accordion を使います。',
    en: 'For a list of headings that each open and close, use Accordion.',
  },
  {
    ja: '画面の上に重ねて出すものは Popover か Dialog を使います。Collapsible はまわりを押し下げて開きます。',
    en: 'For something shown on top of the page, use Popover or Dialog. Collapsible opens in place and pushes the content below down.',
  },
]

const PARTS: { name: string; use: Text }[] = [
  {
    name: 'Collapsible',
    use: {
      ja: '全体。open / defaultOpen、onOpenChange、disabled を受けます。見た目は持ちません',
      en: 'The whole control. Takes open / defaultOpen, onOpenChange and disabled. It has no look of its own',
    },
  },
  {
    name: 'CollapsibleTrigger',
    use: {
      ja: '開閉のボタン。見た目が無いので、render に Button を渡して形を付けます',
      en: 'The button that opens and closes. It has no look, so pass a Button through render',
    },
  },
  {
    name: 'CollapsibleContent',
    use: {
      ja: '開いたときの中身。閉じているあいだは DOM から外れます',
      en: 'The content shown when open. It is removed from the DOM while closed',
    },
  },
]

const STATES: { name: string; look: Text }[] = [
  {
    name: 'data-open / data-closed',
    look: {
      ja: 'Collapsible と CollapsibleContent に付きます。開いたときだけ変える見た目に使います',
      en: 'Set on Collapsible and CollapsibleContent. Use them for styles that change when open',
    },
  },
  {
    name: 'data-panel-open',
    look: {
      ja: '開いているあいだ CollapsibleTrigger に付きます。矢印を回すときなどに使います',
      en: 'Set on CollapsibleTrigger while open. Use it, for example, to rotate an arrow',
    },
  },
  {
    name: 'disabled',
    look: {
      ja: 'ボタンが使えなくなり、開閉できません',
      en: 'The button is disabled and the area cannot be opened or closed',
    },
  },
]

const WORDING: Text[] = [
  {
    ja: 'ボタンの文字は、開くと何が出るかを書きます(「書き出しについて詳しく」「すべて表示」)。',
    en: 'The button says what opening it shows: “More about the export”, “Show all”.',
  },
  {
    ja: 'アイコンだけのボタンには aria-label を付けます。',
    en: 'Give an icon-only button an aria-label.',
  },
]

const A11Y: Text[] = [
  {
    ja: 'CollapsibleTrigger は button で、aria-expanded で開閉を、aria-controls で中身を伝えます。Enter か Space で開閉します。',
    en: 'CollapsibleTrigger is a button that reports open or closed with aria-expanded and points to the content with aria-controls. Enter or Space toggles it.',
  },
  {
    ja: 'ボタンは中身の前に置くのがふつうです。後ろに置くとき(「続きを読む」)は、開いた中身が前に出るので、読み上げの順に気を付けます。',
    en: 'The button usually comes before the content. When it comes after (“Read more”), the content appears above it, so check the reading order.',
  },
  {
    ja: '開閉の動きは付いていません。付けるときは motion-safe: の中に書きます。',
    en: 'There is no open or close motion. If you add one, put it behind motion-safe:.',
  },
]

const CODE = `import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible'

<Collapsible>
  <CollapsibleTrigger
    render={<Button variant="ghost" size="icon-sm" />}
    aria-label="Show all repositories"
  >
    <ChevronsUpDownIcon />
  </CollapsibleTrigger>
  <CollapsibleContent>…</CollapsibleContent>
</Collapsible>`

export function CollapsibleGuide() {
  const t = useT()
  return (
    <DocPage
      title={{ ja: '折りたたみ', en: 'Collapsible' }}
      lead={{
        ja: 'ボタンで 1 つの場所を開いたり閉じたりする部品です。動きは Base UI が持ち、見た目は使う側が付けます。',
        en: 'Opens and closes one area with a button. Base UI supplies the behavior; the look comes from the place that uses it.',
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
        <div className="grid items-start gap-8 sm:grid-cols-2">
          <Collapsible className="flex flex-col gap-2">
            <div className="flex items-center justify-between gap-4">
              <span className="text-sm font-medium">
                {t({ ja: 'リポジトリ 3 件', en: '3 repositories' })}
              </span>
              <CollapsibleTrigger
                render={<Button variant="ghost" size="icon-sm" />}
                aria-label={t({
                  ja: 'リポジトリをすべて表示',
                  en: 'Show all repositories',
                })}
              >
                <ChevronsUpDownIcon />
              </CollapsibleTrigger>
            </div>
            <div className="rounded-xl border px-4 py-2 text-sm">next-base</div>
            <CollapsibleContent className="flex flex-col gap-2">
              <div className="rounded-xl border px-4 py-2 text-sm">
                design-tokens
              </div>
              <div className="rounded-xl border px-4 py-2 text-sm">docs</div>
            </CollapsibleContent>
          </Collapsible>
          <Collapsible className="flex flex-col items-start gap-2">
            <p className="text-sm">
              {t({
                ja: '書き出しには、選んだ期間の請求書がすべて入ります。',
                en: 'The export includes every invoice from the selected period.',
              })}
            </p>
            <CollapsibleContent className="text-sm text-muted-foreground">
              {t({
                ja: '下書きと取り消した請求書は入りません。金額は請求書ごとの通貨のままです。',
                en: 'Drafts and cancelled invoices are left out. Amounts are in the currency of each invoice.',
              })}
            </CollapsibleContent>
            <CollapsibleTrigger
              render={<Button variant="link" className="px-0" />}
            >
              {t({
                ja: '書き出しについて詳しく',
                en: 'More about the export',
              })}
            </CollapsibleTrigger>
          </Collapsible>
        </div>
      </DocSection>

      <DocSection title={{ ja: '状態', en: 'States' }}>
        <DocTable
          head={[
            { ja: '属性', en: 'Attribute' },
            { ja: '付くとき', en: 'When' },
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
            source={{
              label: 'WCAG 2.2 — Understanding 2.4.6 Headings and Labels',
              href: 'https://www.w3.org/WAI/WCAG22/Understanding/headings-and-labels.html',
            }}
            caption={{
              ja: 'ボタンの文字で、開くと何が出るかが分かります。',
              en: 'The button says what opening it will show.',
            }}
          >
            <Collapsible className="flex flex-col items-start gap-2">
              <CollapsibleTrigger render={<Button variant="outline" />}>
                {t({ ja: '詳しい設定を表示', en: 'Show advanced settings' })}
              </CollapsibleTrigger>
              <CollapsibleContent className="text-sm text-muted-foreground">
                {t({ ja: '詳しい設定', en: 'Advanced settings' })}
              </CollapsibleContent>
            </Collapsible>
          </Example>
          <Example
            kind="dont"
            source={{
              label: 'WCAG 2.2 — Understanding 2.4.6 Headings and Labels',
              href: 'https://www.w3.org/WAI/WCAG22/Understanding/headings-and-labels.html',
            }}
            caption={{
              ja: '名前の無い矢印だけでは、何が開くのか分かりません。',
              en: 'An arrow with no name does not say what will open.',
            }}
          >
            <Collapsible>
              <CollapsibleTrigger
                render={<Button variant="ghost" size="icon-sm" />}
                aria-label={t({ ja: '開く', en: 'Open' })}
              >
                <ChevronsUpDownIcon />
              </CollapsibleTrigger>
              <CollapsibleContent className="text-sm">…</CollapsibleContent>
            </Collapsible>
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
