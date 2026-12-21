import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import {
  DocPage,
  DocSection,
  DocTable,
  Rules,
  TokenName,
  useT,
  type Text,
} from '../docs/DocKit'

const BREAKPOINTS: { name: string; px: string; use: Text }[] = [
  {
    name: '—',
    px: '0',
    use: {
      ja: '電話。1 列で組みます',
      en: 'Phones. One column',
    },
  },
  {
    name: 'sm',
    px: '640px',
    use: {
      ja: '大きな電話と小さなタブレット。カードを 2 列にします',
      en: 'Large phones and small tablets. Cards go to two columns',
    },
  },
  {
    name: 'md',
    px: '768px',
    use: {
      ja: 'タブレット。2 列の組みを保ちます',
      en: 'Tablets. Keep the two-column layout',
    },
  },
  {
    name: 'lg',
    px: '1024px',
    use: {
      ja: 'ノート PC。カードを 4 列にします',
      en: 'Laptops. Cards go to four columns',
    },
  },
  {
    name: 'xl',
    px: '1280px',
    use: { ja: '大きな画面', en: 'Large screens' },
  },
]

const RULES: Text[] = [
  {
    ja: '狭い画面から先に組みます。接頭辞の無いクラスが電話の見た目で、sm: や md: で広い画面の分を足します。',
    en: 'Build for the narrow screen first. Unprefixed classes are the phone layout, and sm: or md: add what wider screens need.',
  },
  {
    ja: '切り替えの幅は Tailwind の既定の 5 つだけを使います。min-[900px]: のような独自の幅は足しません。',
    en: 'Use only the five default Tailwind breakpoints. Do not add custom widths such as min-[900px]:.',
  },
  {
    ja: '横にスクロールさせてよいのは表だけです。表は DataTable が枠の中でスクロールさせるので、ページ全体は横に動きません。',
    en: 'Only tables may scroll sideways. DataTable scrolls inside its own frame, so the page itself never moves sideways.',
  },
  {
    ja: '長い文章の幅は max-w-prose か max-w-4xl で止めます。1 行が長すぎると読みにくくなります。',
    en: 'Cap long text with max-w-prose or max-w-4xl. Lines that run too long are hard to read.',
  },
  {
    ja: '画面の幅で要素を消しません。狭い画面でも同じことができるように、畳むか並べ替えます。',
    en: 'Do not remove things at a breakpoint. Fold or reorder them so narrow screens can still do the same job.',
  },
]

function LayoutPage() {
  const t = useT()
  return (
    <DocPage
      title={{ ja: '画面の幅', en: 'Breakpoints' }}
      lead={{
        ja: '画面の幅ごとの切り替えは、Tailwind の既定の段をそのまま使います。',
        en: 'Responsive behavior uses the default Tailwind breakpoints unchanged.',
      }}
    >
      <DocSection title={{ ja: '決まり', en: 'Rules' }}>
        <Rules items={RULES} />
      </DocSection>
      <DocSection title={{ ja: '切り替えの幅', en: 'Breakpoints' }}>
        <DocTable
          head={[
            { ja: '接頭辞', en: 'Prefix' },
            { ja: 'この幅から', en: 'From' },
            { ja: '使いどころ', en: 'Use' },
          ]}
        >
          {BREAKPOINTS.map((item) => (
            <tr key={item.px}>
              <td>
                <TokenName>{item.name}</TokenName>
              </td>
              <td className="tabular-nums">{item.px}</td>
              <td>{t(item.use)}</td>
            </tr>
          ))}
        </DocTable>
      </DocSection>
    </DocPage>
  )
}

const meta = {
  title: 'Foundations/Breakpoints',
  component: LayoutPage,
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof LayoutPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
