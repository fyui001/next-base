import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import {
  Computed,
  DocPage,
  DocSection,
  DocTable,
  Rules,
  TokenName,
  useT,
  type Text,
} from '../docs/DocKit'

const SIZES: { className: string; use: Text }[] = [
  {
    className: 'text-xs',
    use: {
      ja: 'バッジ、補足、表の中の小さな注記',
      en: 'Badges, captions and small notes inside tables',
    },
  },
  {
    className: 'text-sm',
    use: {
      ja: '本文と部品の字。迷ったらこれです',
      en: 'Body text and text inside components. The default choice',
    },
  },
  {
    className: 'text-base',
    use: {
      ja: 'カードの見出し、ページの導入の文',
      en: 'Card titles and the lead paragraph of a page',
    },
  },
  {
    className: 'text-lg',
    use: { ja: '節の見出し', en: 'Section headings' },
  },
  {
    className: 'text-2xl',
    use: {
      ja: 'ページの見出し、ダッシュボードの大きな数字',
      en: 'Page headings and large dashboard numbers',
    },
  },
]

const WEIGHTS: { className: string; use: Text }[] = [
  {
    className: 'font-normal',
    use: { ja: '本文', en: 'Body text' },
  },
  {
    className: 'font-medium',
    use: {
      ja: '見出し、ラベル、ボタン、表の見出し。日本語は太い 700 で出ます',
      en: 'Headings, labels, buttons and table headers. Japanese text renders in the 700 face',
    },
  },
]

const RULES: Text[] = [
  {
    ja: '字の大きさは下の 5 段から選びます。text-[13px] のような、段に無い大きさは書きません。',
    en: 'Pick a size from the five steps below. Do not write sizes outside the scale, such as text-[13px].',
  },
  {
    ja: '部品の中と本文は text-sm が基準です。Rhea は詰まった見た目なので、本文を text-base に上げると部品とつり合わなくなります。',
    en: 'text-sm is the base for components and body text. Rhea is a compact style, so raising body text to text-base puts it out of balance with the components.',
  },
  {
    ja: '強調は太さ 1 段(font-medium)で付けます。font-bold は使いません。LINE Seed JP には中間の太さが無いので、font-medium の日本語は太い 700 で、英数字は 500 で出ます。',
    en: 'Emphasize with one step of weight, font-medium. Do not use font-bold. LINE Seed JP has no medium weight, so under font-medium Japanese text renders at 700 and Latin text at 500.',
  },
  {
    ja: '見出しは h1 から順に、飛ばさずに使います。見た目の大きさで見出しの段を選びません。',
    en: 'Use headings in order from h1 without skipping levels. Do not choose a heading level for its size.',
  },
  {
    ja: '補足の字は text-muted-foreground で弱めます。字を小さくして弱めるのは text-xs までです。',
    en: 'Subdue secondary text with text-muted-foreground. Shrinking text to subdue it stops at text-xs.',
  },
  {
    ja: '数字を縦にそろえる表や金額には tabular-nums を付けます。',
    en: 'Add tabular-nums to tables and amounts where digits should line up.',
  },
]

function TypographyPage() {
  const t = useT()
  return (
    <DocPage
      title={{ ja: '字', en: 'Typography' }}
      lead={{
        ja: '英数字は Inter、日本語は LINE Seed JP です。next/font で読み込み、font-sans と font-heading の両方に当てています。どの端末でも同じ字で出ます。',
        en: 'Latin text is set in Inter and Japanese in LINE Seed JP, loaded with next/font and applied to both font-sans and font-heading. Every device shows the same typefaces.',
      }}
    >
      <DocSection title={{ ja: '決まり', en: 'Rules' }}>
        <Rules items={RULES} />
      </DocSection>
      <DocSection title={{ ja: '大きさ', en: 'Size' }}>
        <DocTable
          head={[
            { ja: '見本', en: 'Sample' },
            { ja: '名前', en: 'Class' },
            { ja: '大きさ / 行の高さ', en: 'Size / line height' },
            { ja: '使いどころ', en: 'Use' },
          ]}
        >
          {SIZES.map((size) => (
            <tr key={size.className}>
              <td>
                <span className={size.className}>
                  {t({ ja: '設定を保存 Save', en: 'Save settings' })}
                </span>
              </td>
              <td>
                <TokenName>{size.className}</TokenName>
              </td>
              <td>
                <Computed className={size.className} property="fontSize" /> /{' '}
                <Computed className={size.className} property="lineHeight" />
              </td>
              <td>{t(size.use)}</td>
            </tr>
          ))}
        </DocTable>
      </DocSection>
      <DocSection title={{ ja: '太さ', en: 'Weight' }}>
        <DocTable
          head={[
            { ja: '見本', en: 'Sample' },
            { ja: '名前', en: 'Class' },
            { ja: '使いどころ', en: 'Use' },
          ]}
        >
          {WEIGHTS.map((weight) => (
            <tr key={weight.className}>
              <td>
                <span className={weight.className}>
                  {t({ ja: '設定を保存 Save', en: 'Save settings' })}
                </span>
              </td>
              <td>
                <TokenName>{weight.className}</TokenName>
              </td>
              <td>{t(weight.use)}</td>
            </tr>
          ))}
        </DocTable>
      </DocSection>
    </DocPage>
  )
}

const meta = {
  title: 'Foundations/Typography',
  component: TypographyPage,
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof TypographyPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
