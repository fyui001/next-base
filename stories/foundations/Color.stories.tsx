import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { useMemo } from 'react'
import {
  DocPage,
  DocSection,
  Rules,
  TokenName,
  useT,
  useThemed,
  type Text,
} from '../docs/DocKit'

interface Role {
  token: string
  pair?: string
  need?: number
  use: Text
}

interface Group {
  title: Text
  lead: Text
  roles: Role[]
}

const GROUPS: Group[] = [
  {
    title: { ja: '地と字', en: 'Surfaces and text' },
    lead: {
      ja: '画面の地の色と、その上に載る字の色です。地と字は必ず組で使います。',
      en: 'Background colors and the text that sits on them. A surface and its text color are always used as a pair.',
    },
    roles: [
      {
        token: 'background',
        pair: 'foreground',
        use: { ja: 'ページの地と本文', en: 'Page background and body text' },
      },
      {
        token: 'card',
        pair: 'card-foreground',
        use: {
          ja: 'カードのように、地から一段持ち上げた面',
          en: 'Raised surfaces such as cards',
        },
      },
      {
        token: 'popover',
        pair: 'popover-foreground',
        use: {
          ja: 'メニュー・ポップオーバー・ダイアログ',
          en: 'Menus, popovers and dialogs',
        },
      },
      {
        token: 'muted',
        pair: 'muted-foreground',
        use: {
          ja: '控えめな面と、補足の字(説明文・プレースホルダー)',
          en: 'Subdued surfaces and secondary text (descriptions, placeholders)',
        },
      },
      {
        token: 'table-header',
        pair: 'table-header-foreground',
        use: { ja: '表の見出しの行', en: 'Table header row' },
      },
      {
        token: 'sidebar',
        pair: 'sidebar-foreground',
        use: { ja: '横のナビゲーション', en: 'Side navigation' },
      },
    ],
  },
  {
    title: { ja: '操作', en: 'Actions' },
    lead: {
      ja: 'ボタンなど、押せるものの色です。',
      en: 'Colors for buttons and other things people can press.',
    },
    roles: [
      {
        token: 'primary',
        pair: 'primary-foreground',
        use: {
          ja: 'その画面でいちばん大事な操作',
          en: 'The most important action on the screen',
        },
      },
      {
        token: 'secondary',
        pair: 'secondary-foreground',
        use: {
          ja: '主な操作の隣に置く、ふつうの操作',
          en: 'Ordinary actions that sit next to the primary one',
        },
      },
      {
        token: 'accent',
        pair: 'accent-foreground',
        use: {
          ja: 'ホバーや選択中の行など、いま指しているもの',
          en: 'Hovered or selected items',
        },
      },
      {
        token: 'destructive',
        need: 4.5,
        use: {
          ja: '消す・取り消せない操作と、エラー',
          en: 'Destructive or irreversible actions, and errors',
        },
      },
      {
        token: 'link',
        need: 4.5,
        use: {
          ja: '文中のリンクと、Button・Badge の link の形の字',
          en: 'Links in text, and the text of the link variant of Button and Badge',
        },
      },
    ],
  },
  {
    title: { ja: '状態', en: 'Status' },
    lead: {
      ja: '結果や状態を伝える色です。next-base が shadcn/ui の基本の色に足したものです。',
      en: 'Colors that report a result or a state. These are additions to the base shadcn/ui palette.',
    },
    roles: [
      {
        token: 'success',
        pair: 'success-foreground',
        use: { ja: 'うまくいった、有効', en: 'Succeeded, active' },
      },
      {
        token: 'warning',
        pair: 'warning-foreground',
        use: {
          ja: '注意が要る、止まっている',
          en: 'Needs attention, suspended',
        },
      },
      {
        token: 'info',
        pair: 'info-foreground',
        use: {
          ja: '知らせ、処理の途中',
          en: 'Informational, in progress',
        },
      },
    ],
  },
  {
    title: { ja: '線', en: 'Lines' },
    lead: {
      ja: '区切りの線、入力の部品の枠、フォーカスの輪の色です。',
      en: 'Dividers, control outlines and the focus ring.',
    },
    roles: [
      {
        token: 'border',
        use: { ja: '区切りの線、カードの枠', en: 'Dividers and card outlines' },
      },
      {
        token: 'input',
        use: { ja: '入力欄の地', en: 'Input fills' },
      },
      {
        token: 'control-border',
        need: 3,
        use: {
          ja: '入力欄・選択欄・チェックボックス・ラジオボタンの枠',
          en: 'Outlines of inputs, selects, checkboxes and radio buttons',
        },
      },
      {
        token: 'ring',
        need: 3,
        use: {
          ja: 'キーボードで選んでいる要素を囲む輪',
          en: 'The ring around the element that has keyboard focus',
        },
      },
    ],
  },
]

const RULES: Text[] = [
  {
    ja: '色は名前で使います。bg-primary や text-muted-foreground のように書き、色の値を画面のコードに直に書きません。値は app/foundations.css にあり、primary などの主な色だけは app/color-themes.css にあります。',
    en: 'Use colors by name, such as bg-primary or text-muted-foreground. Never write a color value in screen code. Values live in app/foundations.css, except the main colors such as primary, which live in app/color-themes.css.',
  },
  {
    ja: '主な色は lib/color-theme.ts の COLOR_THEME で選びます。既定は blue です。選べるのは shadcn のテーマと同じ名前と値で、替えるときはこの 1 語だけを書き換えます。',
    en: 'Choose the main color with COLOR_THEME in lib/color-theme.ts. The default is blue. The choices are shadcn’s themes with the same names and values; to change it, edit that one word.',
  },
  {
    ja: '地と字は組で使います。bg-primary の上の字は text-primary-foreground です。別の組の字を載せると、ダークモードで読めなくなります。',
    en: 'Use a surface with its own text color. Text on bg-primary is text-primary-foreground. Mixing pairs breaks in dark mode.',
  },
  {
    ja: 'primary は 1 つの画面で 1 つの操作に使います。いくつも並べると、どれが大事か分からなくなります。',
    en: 'Use primary for one action per screen. Several primary buttons side by side hide which one matters.',
  },
  {
    ja: 'destructive は、消す操作・取り消せない操作・エラーだけに使います。目立たせたいだけのときには使いません。',
    en: 'Use destructive only for deleting, irreversible actions and errors, never just to draw attention.',
  },
  {
    ja: 'リンクの字は text-link で書きます。primary は地の色で、ダークモードでは字にすると暗すぎて読めません。',
    en: 'Write link text with text-link. primary is a surface color, and as text it is too dark to read in dark mode.',
  },
  {
    ja: '状態を色だけで伝えません。言葉かアイコンを必ず添えます。色の見分けがつかない人にも伝わるようにするためです。',
    en: 'Never report a state by color alone. Add a word or an icon so it also reaches people who cannot tell the colors apart.',
  },
  {
    ja: '字と地の明るさの比は 4.5:1 以上にします。24px 以上の大きな字と、部品の境界・アイコンは 3:1 以上です(WCAG 2.2 の AA)。下の表に、いまの値で測った比と、基準に届いているかを出しています。',
    en: 'Keep text at 4.5:1 or more against its surface. Large text (24px and up), component boundaries and icons need 3:1 or more (WCAG 2.2 AA). The tables below show the ratio measured from the current values and whether it meets the minimum.',
  },
]

type Rgb = [number, number, number, number]

function resolve(value: string): Rgb {
  const canvas = document.createElement('canvas')
  canvas.width = 1
  canvas.height = 1
  const context = canvas.getContext('2d', { willReadFrequently: true })
  if (!context) return [0, 0, 0, 1]
  context.fillStyle = value
  context.fillRect(0, 0, 1, 1)
  const [r, g, b, a] = context.getImageData(0, 0, 1, 1).data
  return [r, g, b, a / 255]
}

function over(top: Rgb, bottom: Rgb): Rgb {
  const alpha = top[3]
  return [
    top[0] * alpha + bottom[0] * (1 - alpha),
    top[1] * alpha + bottom[1] * (1 - alpha),
    top[2] * alpha + bottom[2] * (1 - alpha),
    1,
  ]
}

function luminance([r, g, b]: Rgb) {
  const channel = (value: number) => {
    const s = value / 255
    return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4
  }
  return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b)
}

function contrast(a: Rgb, b: Rgb) {
  const [light, dark] = [luminance(a), luminance(b)].sort((x, y) => y - x)
  return (light + 0.05) / (dark + 0.05)
}

interface Measured {
  need: number | null
  ratio: number
  against: string
}

function measure(roles: Role[]) {
  const style = getComputedStyle(document.documentElement)
  const read = (token: string) => style.getPropertyValue(`--${token}`).trim()
  const page = resolve(read('background'))
  const result: Record<string, Measured> = {}
  for (const role of roles) {
    const surface = over(resolve(read(role.token)), page)
    const other = role.pair ? over(resolve(read(role.pair)), surface) : page
    result[role.token] = {
      need: role.need ?? (role.pair ? 4.5 : null),
      ratio: contrast(surface, other),
      against: role.pair ?? 'background',
    }
  }
  return JSON.stringify(result)
}

function useMeasuredRoles(roles: Role[]): Record<string, Measured> {
  const json = useThemed(() => measure(roles))
  return useMemo(() => (json ? JSON.parse(json) : {}), [json])
}

function Verdict({ ratio, need }: { ratio: number; need: number | null }) {
  const t = useT()
  if (need === null) {
    return (
      <span className="text-xs text-muted-foreground">
        {t({ ja: '基準なし', en: 'no minimum' })}
      </span>
    )
  }
  const pass = ratio >= need
  return (
    <span className="text-xs font-medium">
      {pass
        ? t({ ja: `✓ ${need}:1 以上`, en: `✓ meets ${need}:1` })
        : t({ ja: `✗ ${need}:1 に届かない`, en: `✗ below ${need}:1` })}
    </span>
  )
}

function RoleTable({ group }: { group: Group }) {
  const t = useT()
  const measured = useMeasuredRoles(group.roles)

  return (
    <div className="overflow-x-auto rounded-xl border">
      <table data-doc="table" className="w-full table-fixed text-left text-sm">
        <thead className="bg-table-header text-table-header-foreground">
          <tr>
            <th scope="col" className="w-32 px-3 py-2 font-medium">
              {t({ ja: '見本', en: 'Sample' })}
            </th>
            <th scope="col" className="w-60 px-3 py-2 font-medium">
              {t({ ja: '名前', en: 'Token' })}
            </th>
            <th scope="col" className="px-3 py-2 font-medium">
              {t({ ja: '使いどころ', en: 'Use' })}
            </th>
            <th scope="col" className="w-48 px-3 py-2 font-medium">
              {t({ ja: '明るさの比', en: 'Contrast' })}
            </th>
          </tr>
        </thead>
        <tbody>
          {group.roles.map((role) => {
            const item = measured[role.token]
            return (
              <tr key={role.token} className="border-t align-middle">
                <td className="px-3 py-2">
                  <div
                    className="flex h-10 w-24 items-center justify-center rounded-lg border text-sm font-medium"
                    style={{
                      backgroundColor: `var(--${role.token})`,
                      color: role.pair ? `var(--${role.pair})` : undefined,
                    }}
                  >
                    {role.pair ? 'Aa' : ''}
                  </div>
                </td>
                <td className="px-3 py-2">
                  <div className="flex flex-col items-start gap-1">
                    <TokenName>{role.token}</TokenName>
                    {role.pair && <TokenName>{role.pair}</TokenName>}
                  </div>
                </td>
                <td className="px-3 py-2">{t(role.use)}</td>
                <td className="px-3 py-2 tabular-nums">
                  {item && (
                    <span>
                      {item.ratio.toFixed(2)}:1{' '}
                      <Verdict ratio={item.ratio} need={item.need} />
                      <span className="block text-xs text-muted-foreground">
                        {t({ ja: '相手: ', en: 'against ' })}
                        {item.against}
                      </span>
                    </span>
                  )}
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}

function ColorPage() {
  return (
    <DocPage
      title={{ ja: '色', en: 'Color' }}
      lead={{
        ja: 'next-base の色は、役目の名前で決まっています。この表はいまの値をその場で読んで描いているので、上のテーマの切り替えでライトとダークの両方を確かめられます。',
        en: 'Colors in next-base are named by the job they do. These tables read the current values live, so the theme switch in the toolbar shows both light and dark.',
      }}
    >
      <DocSection title={{ ja: '決まり', en: 'Rules' }}>
        <Rules items={RULES} />
      </DocSection>
      {GROUPS.map((group) => (
        <DocSection key={group.title.en} title={group.title} lead={group.lead}>
          <RoleTable group={group} />
        </DocSection>
      ))}
    </DocPage>
  )
}

const meta = {
  title: 'Foundations/Color',
  component: ColorPage,
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof ColorPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
