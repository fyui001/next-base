import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { Download, Search, Settings, Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  DocPage,
  DocSection,
  DocTable,
  Rules,
  TokenName,
  useT,
  type Text,
} from '../docs/DocKit'

const SIZES: { className: string; px: string; use: Text }[] = [
  {
    className: 'size-3',
    px: '12px',
    use: { ja: 'xs の部品の中', en: 'Inside xs components' },
  },
  {
    className: 'size-4',
    px: '16px',
    use: {
      ja: 'ボタン・メニュー・入力欄の中。基準です',
      en: 'Inside buttons, menus and inputs. The base size',
    },
  },
  {
    className: 'size-6',
    px: '24px',
    use: {
      ja: '何も無いときの案内など、単独で見せるとき',
      en: 'Standing alone, such as in an empty state',
    },
  },
]

const RULES: Text[] = [
  {
    ja: 'アイコンは lucide-react から使います。ほかのアイコン集を混ぜません。線の太さと形がそろわなくなります。',
    en: 'Use icons from lucide-react only. Mixing icon sets breaks the consistency of stroke and shape.',
  },
  {
    ja: 'ボタンやメニューの中では大きさを指定しません。部品が 16px(xs では 12px)にそろえます。',
    en: 'Do not size icons inside buttons and menus. The component sets them to 16px, or 12px at xs.',
  },
  {
    ja: '色は指定しません。アイコンは周りの字の色になります。',
    en: 'Do not color icons. They take the color of the surrounding text.',
  },
  {
    ja: 'アイコンだけのボタンには aria-label で名前を付けます。名前が無いと、読み上げで何のボタンか分かりません。',
    en: 'Give an icon-only button a name with aria-label. Without one a screen reader cannot say what the button does.',
  },
  {
    ja: '字の隣に置く飾りのアイコンは、読み上げから外します(lucide-react は既定で aria-hidden を付けます)。',
    en: 'A decorative icon next to text is hidden from screen readers. lucide-react adds aria-hidden by default.',
  },
  {
    ja: '意味が広く通じるアイコン(検索、設定、閉じる、ごみ箱)のほかは、字を添えます。',
    en: 'Apart from widely understood icons (search, settings, close, trash), pair an icon with text.',
  },
]

function IconsPage() {
  const t = useT()
  return (
    <DocPage
      title={{ ja: 'アイコン', en: 'Icons' }}
      lead={{
        ja: 'アイコンは lucide-react の線のアイコンです。',
        en: 'Icons are the outline icons from lucide-react.',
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
            { ja: '大きさ', en: 'Size' },
            { ja: '使いどころ', en: 'Use' },
          ]}
        >
          {SIZES.map((size) => (
            <tr key={size.className}>
              <td>
                <Settings className={size.className} />
              </td>
              <td>
                <TokenName>{size.className}</TokenName>
              </td>
              <td className="tabular-nums">{size.px}</td>
              <td>{t(size.use)}</td>
            </tr>
          ))}
        </DocTable>
      </DocSection>
      <DocSection title={{ ja: '使い方の見本', en: 'In use' }}>
        <div className="flex flex-wrap items-center gap-2">
          <Button>
            <Download data-icon="inline-start" />
            {t({ ja: '書き出す', en: 'Export' })}
          </Button>
          <Button
            variant="outline"
            size="icon"
            aria-label={t({ ja: '検索', en: 'Search' })}
          >
            <Search />
          </Button>
          <Button variant="destructive">
            <Trash2 data-icon="inline-start" />
            {t({ ja: '削除', en: 'Delete' })}
          </Button>
        </div>
      </DocSection>
    </DocPage>
  )
}

const meta = {
  title: 'Foundations/Icons',
  component: IconsPage,
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof IconsPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
