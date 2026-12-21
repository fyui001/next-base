import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { Button } from '@/components/ui/button'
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

const STEPS: { step: string; width: string; use: Text }[] = [
  {
    step: '1',
    width: 'w-1',
    use: {
      ja: 'アイコンと字のあいだの最小',
      en: 'Smallest gap between an icon and its label',
    },
  },
  {
    step: '1.5',
    width: 'w-1.5',
    use: {
      ja: 'ボタンの中のアイコンと字',
      en: 'Icon and label inside a button',
    },
  },
  {
    step: '2',
    width: 'w-2',
    use: {
      ja: '並んだボタンのあいだ、ラベルと入力欄のあいだ',
      en: 'Between adjacent buttons, between a label and its input',
    },
  },
  {
    step: '3',
    width: 'w-3',
    use: {
      ja: '表のセルの左右、小さな部品の内側',
      en: 'Table cell padding, inside small components',
    },
  },
  {
    step: '4',
    width: 'w-4',
    use: {
      ja: 'カードの内側、フォームの項目のあいだ',
      en: 'Inside cards, between form fields',
    },
  },
  {
    step: '6',
    width: 'w-6',
    use: {
      ja: 'ダイアログの内側、カードとカードのあいだ',
      en: 'Inside dialogs, between cards',
    },
  },
  {
    step: '8',
    width: 'w-8',
    use: { ja: 'ページの端の余白', en: 'Page margins' },
  },
  {
    step: '10',
    width: 'w-10',
    use: {
      ja: 'ページの中の大きな節のあいだ',
      en: 'Between major sections of a page',
    },
  },
]

const HEIGHTS: {
  size: 'xs' | 'sm' | 'default' | 'lg'
  height: string
  use: Text
}[] = [
  {
    size: 'xs',
    height: 'h-6',
    use: {
      ja: '表の行の中など、特に狭い場所',
      en: 'Very tight places such as inside a table row',
    },
  },
  {
    size: 'sm',
    height: 'h-7',
    use: {
      ja: 'ツールバー、表の上の操作',
      en: 'Toolbars and actions above a table',
    },
  },
  {
    size: 'default',
    height: 'h-8',
    use: {
      ja: 'ふつうの操作。迷ったらこれです',
      en: 'Ordinary actions. The default choice',
    },
  },
  {
    size: 'lg',
    height: 'h-9',
    use: {
      ja: '指で押す画面と、ページでいちばん大事な操作',
      en: 'Touch screens and the single most important action on a page',
    },
  },
]

const RULES: Text[] = [
  {
    ja: '余白は Tailwind の段(1 段 = 4px)から選びます。p-[13px] のような、段に無い値は書きません。',
    en: 'Pick spacing from the Tailwind scale, where one step is 4px. Do not write values outside the scale, such as p-[13px].',
  },
  {
    ja: '並べるときは親に gap を付けます。子に 1 つずつ margin を付けません。',
    en: 'Space siblings with gap on the parent, not with margin on each child.',
  },
  {
    ja: '関係の近いものは狭く、遠いものは広く空けます。ラベルと入力欄は 2、項目と項目は 4、節と節は 10 です。',
    en: 'Keep related things close and unrelated things apart: 2 between a label and its input, 4 between fields, 10 between sections.',
  },
  {
    ja: '部品の高さは size で変えます。h-10 のようなクラスで上書きしません。',
    en: 'Change the height of a component with its size prop, not by overriding it with a class such as h-10.',
  },
  {
    ja: '指で押す画面では、押せるものの大きさを 24px 以上にし、隣と重ならないようにします(WCAG 2.2 の 2.5.8)。xs の部品は指で押す画面に置きません。',
    en: 'On touch screens keep targets at least 24px and clear of their neighbors (WCAG 2.2, 2.5.8). Do not place xs components on touch screens.',
  },
]

function SpacingPage() {
  const t = useT()
  return (
    <DocPage
      title={{ ja: '余白と大きさ', en: 'Spacing and size' }}
      lead={{
        ja: 'Rhea は、余白の段そのものは変えずに、部品の大きさを小さくして詰めた見た目です。だから p-4 は 16px のままで、ほかの Tailwind のプロジェクトと同じ意味です。',
        en: 'Rhea gets its compact look by making components smaller, not by changing the spacing scale. p-4 is still 16px, the same as in any Tailwind project.',
      }}
    >
      <DocSection title={{ ja: '決まり', en: 'Rules' }}>
        <Rules items={RULES} />
      </DocSection>
      <DocSection title={{ ja: '余白の段', en: 'Spacing scale' }}>
        <DocTable
          head={[
            { ja: '見本', en: 'Sample' },
            { ja: '段', en: 'Step' },
            { ja: '大きさ', en: 'Size' },
            { ja: '使いどころ', en: 'Use' },
          ]}
        >
          {STEPS.map((item) => (
            <tr key={item.step}>
              <td>
                <div className={`h-4 bg-primary ${item.width}`} />
              </td>
              <td>
                <TokenName>{item.step}</TokenName>
              </td>
              <td>
                <Computed className={item.width} property="width" />
              </td>
              <td>{t(item.use)}</td>
            </tr>
          ))}
        </DocTable>
      </DocSection>
      <DocSection title={{ ja: '部品の高さ', en: 'Component height' }}>
        <DocTable
          head={[
            { ja: '見本', en: 'Sample' },
            { ja: 'size', en: 'size' },
            { ja: '高さ', en: 'Height' },
            { ja: '使いどころ', en: 'Use' },
          ]}
        >
          {HEIGHTS.map((item) => (
            <tr key={item.size}>
              <td>
                <Button size={item.size}>
                  {t({ ja: '保存', en: 'Save' })}
                </Button>
              </td>
              <td>
                <TokenName>{item.size}</TokenName>
              </td>
              <td>
                <Computed className={item.height} property="height" />
              </td>
              <td>{t(item.use)}</td>
            </tr>
          ))}
        </DocTable>
      </DocSection>
    </DocPage>
  )
}

const meta = {
  title: 'Foundations/Spacing',
  component: SpacingPage,
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof SpacingPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
