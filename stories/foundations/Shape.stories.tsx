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

const RADII: { className: string; use: Text }[] = [
  {
    className: 'rounded-lg',
    use: {
      ja: 'ツールチップなど、ごく小さな面',
      en: 'Very small surfaces such as tooltips',
    },
  },
  {
    className: 'rounded-xl',
    use: {
      ja: 'メニューの中の行、表の外枠',
      en: 'Rows inside a menu, the outline of a table',
    },
  },
  {
    className: 'rounded-2xl',
    use: {
      ja: 'ボタン、入力欄、バッジ、タブ。操作する部品の基準です',
      en: 'Buttons, inputs, badges and tabs. The base for controls',
    },
  },
  {
    className: 'rounded-3xl',
    use: {
      ja: 'ポップオーバーのように浮く面',
      en: 'Floating surfaces such as popovers',
    },
  },
  {
    className: 'rounded-full',
    use: { ja: 'アバター、ラジオボタン', en: 'Avatars and radio buttons' },
  },
]

const SHADOWS: { className: string; use: Text }[] = [
  {
    className: 'shadow-none',
    use: {
      ja: 'ページに置いたままの面。枠線で区切ります',
      en: 'Surfaces that sit on the page. Separate them with a border',
    },
  },
  {
    className: 'shadow-sm',
    use: { ja: 'カード', en: 'Cards' },
  },
  {
    className: 'shadow-lg',
    use: {
      ja: 'メニュー、ポップオーバー、選択肢の一覧',
      en: 'Menus, popovers and select lists',
    },
  },
  {
    className: 'shadow-xl',
    use: {
      ja: 'ダイアログとシート。画面のいちばん手前です',
      en: 'Dialogs and sheets, the frontmost layer',
    },
  },
]

const RULES: Text[] = [
  {
    ja: '角の丸みは rounded-lg から rounded-3xl の名前で選びます。もとの値は app/foundations.css の --radius の 1 つで、ほかの段はそこから計算しています。',
    en: 'Pick a radius by name, rounded-lg to rounded-3xl. They are all computed from one value, --radius in app/foundations.css.',
  },
  {
    ja: '入れ子にするときは、内側の角を外側より 1 段小さくします。同じ丸みを重ねると、内側が太って見えます。',
    en: 'When nesting, give the inner corner one step less than the outer. Equal radii make the inner shape look swollen.',
  },
  {
    ja: '影は、手前にあるものほど強くします。ページの上の面は影なしか shadow-sm、浮く面は shadow-lg、画面を覆う面は shadow-xl です。',
    en: 'The closer a surface is to the viewer, the stronger its shadow: none or shadow-sm on the page, shadow-lg for floating surfaces, shadow-xl for surfaces that cover the screen.',
  },
  {
    ja: '影だけで境界や状態を表しません。Windows のハイコントラスト表示では影が消えるので、境界には枠線を使います。',
    en: 'Do not rely on a shadow alone for a boundary or a state. Shadows disappear in Windows high-contrast mode, so use a border for boundaries.',
  },
  {
    ja: '枠線は 1px で、色は border です。入力欄の枠は input です。太さや色を画面ごとに変えません。',
    en: 'Borders are 1px in the border color, and inputs use input. Do not vary the width or color per screen.',
  },
]

function ShapePage() {
  const t = useT()
  return (
    <DocPage
      title={{ ja: '角・影・枠線', en: 'Radius, elevation and borders' }}
      lead={{
        ja: 'Rhea は角を大きく丸め、影を控えめに使う見た目です。',
        en: 'Rhea rounds corners generously and uses shadows sparingly.',
      }}
    >
      <DocSection title={{ ja: '決まり', en: 'Rules' }}>
        <Rules items={RULES} />
      </DocSection>
      <DocSection title={{ ja: '角の丸み', en: 'Radius' }}>
        <DocTable
          head={[
            { ja: '見本', en: 'Sample' },
            { ja: '名前', en: 'Class' },
            { ja: '大きさ', en: 'Size' },
            { ja: '使いどころ', en: 'Use' },
          ]}
        >
          {RADII.map((radius) => (
            <tr key={radius.className}>
              <td>
                <div
                  className={`size-14 border bg-muted ${radius.className}`}
                />
              </td>
              <td>
                <TokenName>{radius.className}</TokenName>
              </td>
              <td>
                {radius.className === 'rounded-full' ? (
                  t({ ja: '円', en: 'Circle' })
                ) : (
                  <Computed
                    className={radius.className}
                    property="borderRadius"
                  />
                )}
              </td>
              <td>{t(radius.use)}</td>
            </tr>
          ))}
        </DocTable>
      </DocSection>
      <DocSection title={{ ja: '影', en: 'Elevation' }}>
        <DocTable
          head={[
            { ja: '見本', en: 'Sample' },
            { ja: '名前', en: 'Class' },
            { ja: '使いどころ', en: 'Use' },
          ]}
        >
          {SHADOWS.map((shadow) => (
            <tr key={shadow.className}>
              <td>
                <div className="p-3">
                  <div
                    className={`h-12 w-24 rounded-2xl border bg-card ${shadow.className}`}
                  />
                </div>
              </td>
              <td>
                <TokenName>{shadow.className}</TokenName>
              </td>
              <td>{t(shadow.use)}</td>
            </tr>
          ))}
        </DocTable>
      </DocSection>
    </DocPage>
  )
}

const meta = {
  title: 'Foundations/Shape',
  component: ShapePage,
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof ShapePage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
