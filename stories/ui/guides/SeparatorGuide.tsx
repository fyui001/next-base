import { Separator } from '@/components/ui/separator'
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
    ja: '内容のまとまりを線で分けるときに使います。',
    en: 'Use a separator to divide groups of content with a line.',
  },
  {
    ja: 'まず余白で分けます。余白だけでは区切りが分からないときに線を足します。',
    en: 'Divide with spacing first. Add a line only when spacing alone does not show the break.',
  },
  {
    ja: 'Table の行のあいだの線は Table が持っています。Separator を足しません。',
    en: 'Table already draws the lines between its rows. Do not add a Separator.',
  },
  {
    ja: 'メニューの中の区切りには DropdownMenuSeparator を使います。',
    en: 'Use DropdownMenuSeparator for dividers inside a menu.',
  },
]

const ORIENTATION: Text[] = [
  {
    ja: '線の色は border で、太さは 1px です。',
    en: 'The line uses the border color and is 1px thick.',
  },
  {
    ja: '横の線は、置いた場所の幅いっぱいに広がります。上下の余白は className で付けます。',
    en: 'A horizontal line fills the width of where it is placed. Add space above and below with className.',
  },
  {
    ja: '縦の線は、横に並べる flex の入れ物の中に置きます。入れ物の高さまで伸びるので、入れ物に高さが要ります。',
    en: 'Put a vertical line inside a flex row. It stretches to the height of that row, so the row needs a height.',
  },
]

const A11Y: Text[] = [
  {
    ja: 'role="separator" と aria-orientation が付き、読み上げにも区切りとして伝わります。',
    en: 'It carries role="separator" and aria-orientation, so a screen reader also reports it as a divider.',
  },
  {
    ja: 'Separator にはフォーカスが移りません。',
    en: 'A separator does not take focus.',
  },
  {
    ja: '見た目だけの線で、区切りとして読ませたくないときは、Separator ではなく枠線のクラス(border-t など)を使います。',
    en: 'For a purely visual line that should not be read as a divider, use a border class such as border-t, not Separator.',
  },
]

const CODE = `import { Separator } from '@/components/ui/separator'

<Separator className="my-4" />

<div className="flex h-5 items-center gap-4">
  <span>Docs</span>
  <Separator orientation="vertical" />
  <span>Components</span>
</div>`

export function SeparatorGuide() {
  const t = useT()
  return (
    <DocPage
      title={{ ja: '区切り線', en: 'Separator' }}
      lead={{
        ja: '内容のまとまりを分ける線です。',
        en: 'A line that divides groups of content.',
      }}
    >
      <DocSection title={{ ja: 'いつ使うか', en: 'When to use' }}>
        <Rules items={WHEN} />
      </DocSection>

      <DocSection
        title={{ ja: '向き', en: 'Orientation' }}
        lead={{
          ja: '向きは orientation で決めます。何も渡さなければ横です。',
          en: 'Set the direction with orientation. It is horizontal when nothing is passed.',
        }}
      >
        <DocTable
          head={[
            { ja: '見本', en: 'Sample' },
            { ja: 'orientation', en: 'orientation' },
            { ja: '使いどころ', en: 'Use' },
          ]}
        >
          <tr>
            <td>
              <Separator />
            </td>
            <td>
              <TokenName>horizontal</TokenName>
            </td>
            <td>
              {t({
                ja: '縦に並んだまとまりのあいだ',
                en: 'Between groups stacked vertically',
              })}
            </td>
          </tr>
          <tr>
            <td>
              <div className="flex h-5 items-center gap-3">
                <span>{t({ ja: '編集', en: 'Edit' })}</span>
                <Separator orientation="vertical" />
                <span>{t({ ja: '複製', en: 'Duplicate' })}</span>
              </div>
            </td>
            <td>
              <TokenName>vertical</TokenName>
            </td>
            <td>
              {t({
                ja: '横に並んだ項目のあいだ',
                en: 'Between items placed side by side',
              })}
            </td>
          </tr>
        </DocTable>
        <Rules items={ORIENTATION} />
      </DocSection>

      <DocSection title={{ ja: 'よい例とよくない例', en: 'Do and don’t' }}>
        <Examples>
          <Example
            kind="do"
            caption={{
              ja: '線は、まとまりとまとまりのあいだに 1 本だけ引きます。',
              en: 'One line, between one group and the next.',
            }}
          >
            <div className="flex w-full flex-col gap-3 text-sm">
              <div className="flex flex-col gap-1">
                <span>{t({ ja: '名前', en: 'Name' })}</span>
                <span>{t({ ja: 'メール', en: 'Email' })}</span>
              </div>
              <Separator />
              <div className="flex flex-col gap-1">
                <span>{t({ ja: '通知', en: 'Notifications' })}</span>
                <span>{t({ ja: '言語', en: 'Language' })}</span>
              </div>
            </div>
          </Example>
          <Example
            kind="dont"
            caption={{
              ja: '項目ごとに線を引くと、まとまりが見えなくなります。',
              en: 'A line after every item hides the groups.',
            }}
          >
            <div className="flex w-full flex-col gap-2 text-sm">
              <span>{t({ ja: '氏名', en: 'Full name' })}</span>
              <Separator />
              <span>{t({ ja: '住所', en: 'Address' })}</span>
              <Separator />
              <span>{t({ ja: '電話', en: 'Phone' })}</span>
              <Separator />
              <span>{t({ ja: '地域', en: 'Region' })}</span>
            </div>
          </Example>
          <Example
            kind="do"
            caption={{
              ja: '縦の線は、高さのある flex の入れ物の中に置きます。',
              en: 'A vertical line goes inside a flex row that has a height.',
            }}
          >
            <div className="flex h-5 items-center gap-4 text-sm">
              <span>{t({ ja: '概要', en: 'Overview' })}</span>
              <Separator orientation="vertical" />
              <span>{t({ ja: '履歴', en: 'History' })}</span>
              <Separator orientation="vertical" />
              <span>{t({ ja: '設定', en: 'Settings' })}</span>
            </div>
          </Example>
          <Example
            kind="dont"
            caption={{
              ja: '枠で囲んだものをさらに線で分けると、線が重なって見えます。',
              en: 'Adding lines between things that already have a frame doubles the lines.',
            }}
          >
            <div className="flex w-full flex-col gap-2 text-sm">
              <div className="rounded-md border p-2">
                {t({ ja: '下書き', en: 'Drafts' })}
              </div>
              <Separator />
              <div className="rounded-md border p-2">
                {t({ ja: '公開済み', en: 'Published' })}
              </div>
            </div>
          </Example>
        </Examples>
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
