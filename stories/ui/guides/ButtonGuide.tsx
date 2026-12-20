import { Download, Plus, Search, Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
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
  'default' | 'outline' | 'secondary' | 'ghost' | 'destructive' | 'link'

const VARIANTS: { variant: Variant; label: Text; use: Text }[] = [
  {
    variant: 'default',
    label: { ja: '保存', en: 'Save' },
    use: {
      ja: 'その画面でいちばん大事な操作。1 つの画面に 1 つです',
      en: 'The most important action on the screen. One per screen',
    },
  },
  {
    variant: 'outline',
    label: { ja: 'キャンセル', en: 'Cancel' },
    use: {
      ja: '主な操作の隣に置く、ふつうの操作。迷ったらこれです',
      en: 'Ordinary actions next to the primary one. The default choice',
    },
  },
  {
    variant: 'secondary',
    label: { ja: '下書きに保存', en: 'Save draft' },
    use: {
      ja: '主な操作ほどではないが、outline より目立たせたい操作',
      en: 'Actions that need more weight than outline but less than the primary',
    },
  },
  {
    variant: 'ghost',
    label: { ja: '編集', en: 'Edit' },
    use: {
      ja: '表の行の中やツールバーなど、たくさん並ぶ操作',
      en: 'Actions that repeat many times, such as in table rows and toolbars',
    },
  },
  {
    variant: 'destructive',
    label: { ja: '削除', en: 'Delete' },
    use: {
      ja: '消す操作と、取り消せない操作',
      en: 'Deleting and other irreversible actions',
    },
  },
  {
    variant: 'link',
    label: { ja: '詳しく見る', en: 'Learn more' },
    use: {
      ja: '文の中に置く、その場で何かをする操作。別のページへ移るものにはリンクを使います',
      en: 'Inline actions inside text. Use a real link for navigation',
    },
  },
]

const WHEN: Text[] = [
  {
    ja: '押すとその場で何かが起きるとき(保存する、消す、ダイアログを開く)に使います。',
    en: 'Use a button when pressing it does something in place: save, delete, open a dialog.',
  },
  {
    ja: '別のページへ移るだけならリンクを使います。見た目をボタンにしたいときは、Button の render に Link を渡し、nativeButton={false} を付けます。',
    en: 'Use a link when it only goes to another page. To make a link look like a button, pass a Link to render and add nativeButton={false}.',
  },
  {
    ja: 'オンとオフを切り替えるものには Switch か Checkbox を使います。',
    en: 'Use Switch or Checkbox for things that turn on and off.',
  },
]

const WORDING: Text[] = [
  {
    ja: 'ラベルは、押すと起きることを動詞で書きます。「保存」「削除」「ユーザーを追加」のように書き、「OK」「はい」「実行」は使いません。',
    en: 'Label a button with the verb for what it does: “Save”, “Delete”, “Add user”. Avoid “OK”, “Yes” and “Submit”.',
  },
  {
    ja: '短くします。日本語は 8 字、英語は 3 語までを目安にします。',
    en: 'Keep it short: about three words in English, eight characters in Japanese.',
  },
  {
    ja: '英語は文頭だけ大文字にします(Add user)。',
    en: 'Use sentence case in English (Add user).',
  },
  {
    ja: 'ダイアログのボタンは、見出しの問いに合わせます。「このユーザーを削除しますか?」には「削除」と「キャンセル」です。',
    en: 'In a dialog, match the buttons to the question in its title: “Delete this user?” takes “Delete” and “Cancel”.',
  },
]

const A11Y: Text[] = [
  {
    ja: 'Tab で移り、Enter か Space で押せます。フォーカスの輪は消しません。',
    en: 'Buttons are reached with Tab and pressed with Enter or Space. Never remove the focus ring.',
  },
  {
    ja: 'アイコンだけのボタンには aria-label で名前を付けます。',
    en: 'Give an icon-only button a name with aria-label.',
  },
  {
    ja: '使えないボタン(disabled)はキーボードで選べず、理由も伝わりません。なぜ押せないのかを近くに書くか、押せるままにして押したときに理由を出します。',
    en: 'A disabled button cannot take focus and does not say why. Explain the reason nearby, or keep it enabled and explain on press.',
  },
  {
    ja: '指で押す画面では size="lg" を使います。xs と sm は指には小さすぎます。',
    en: 'Use size="lg" on touch screens. xs and sm are too small for fingers.',
  },
]

const CODE = `import { Download } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

<Button>Save</Button>

<Button variant="outline">
  <Download data-icon="inline-start" />
  Export
</Button>

<Button variant="ghost" size="icon" aria-label="Search">
  <Search />
</Button>

<Button nativeButton={false} render={<Link href="/users" />}>
  Open users
</Button>`

export function ButtonGuide() {
  const t = useT()
  return (
    <DocPage
      title={{ ja: 'ボタン', en: 'Button' }}
      lead={{
        ja: '押すと、その場で何かが起きる部品です。',
        en: 'A control that does something in place when pressed.',
      }}
    >
      <DocSection title={{ ja: 'いつ使うか', en: 'When to use' }}>
        <Rules items={WHEN} />
      </DocSection>

      <DocSection
        title={{ ja: '種類', en: 'Variants' }}
        lead={{
          ja: '種類は、操作の大事さで選びます。色の好みでは選びません。',
          en: 'Pick a variant by how important the action is, not by color preference.',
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
                <Button variant={item.variant}>{t(item.label)}</Button>
              </td>
              <td>
                <TokenName>{item.variant}</TokenName>
              </td>
              <td>{t(item.use)}</td>
            </tr>
          ))}
        </DocTable>
      </DocSection>

      <DocSection title={{ ja: 'よい例とよくない例', en: 'Do and don’t' }}>
        <Examples>
          <Example
            kind="do"
            caption={{
              ja: '主な操作は 1 つだけにし、ほかは outline にします。',
              en: 'One primary action; the rest are outline.',
            }}
          >
            <Button variant="outline">
              {t({ ja: 'キャンセル', en: 'Cancel' })}
            </Button>
            <Button>{t({ ja: '保存', en: 'Save' })}</Button>
          </Example>
          <Example
            kind="dont"
            caption={{
              ja: '主な操作をいくつも並べると、どれを押せばよいか分かりません。',
              en: 'Several primary buttons hide which one to press.',
            }}
          >
            <Button>{t({ ja: 'キャンセル', en: 'Cancel' })}</Button>
            <Button>{t({ ja: '下書き', en: 'Draft' })}</Button>
            <Button>{t({ ja: '保存', en: 'Save' })}</Button>
          </Example>
          <Example
            kind="do"
            caption={{
              ja: 'ラベルは、押すと起きることを書きます。',
              en: 'The label says what pressing it does.',
            }}
          >
            <Button variant="outline">
              {t({ ja: 'キャンセル', en: 'Cancel' })}
            </Button>
            <Button variant="destructive">
              <Trash2 data-icon="inline-start" />
              {t({ ja: 'ユーザーを削除', en: 'Delete user' })}
            </Button>
          </Example>
          <Example
            kind="dont"
            caption={{
              ja: '「はい」「いいえ」では、問いを読み直さないと何が起きるか分かりません。',
              en: '“Yes” and “No” force people to re-read the question.',
            }}
          >
            <Button variant="outline">{t({ ja: 'いいえ', en: 'No' })}</Button>
            <Button variant="destructive">
              {t({ ja: 'はい', en: 'Yes' })}
            </Button>
          </Example>
          <Example
            kind="do"
            caption={{
              ja: 'アイコンは字の前に 1 つ。意味を補うときだけ付けます。',
              en: 'One icon before the label, only when it adds meaning.',
            }}
          >
            <Button>
              <Plus data-icon="inline-start" />
              {t({ ja: 'ユーザーを追加', en: 'Add user' })}
            </Button>
            <Button variant="outline">
              <Download data-icon="inline-start" />
              {t({ ja: '書き出す', en: 'Export' })}
            </Button>
          </Example>
          <Example
            kind="dont"
            caption={{
              ja: '目立たせるために destructive を使いません。赤は消す操作だけです。',
              en: 'Do not use destructive to draw attention. Red is for deleting only.',
            }}
          >
            <Button variant="destructive">
              {t({ ja: '今すぐ登録', en: 'Sign up now' })}
            </Button>
          </Example>
        </Examples>
      </DocSection>

      <DocSection
        title={{ ja: '大きさ', en: 'Size' }}
        lead={{
          ja: '高さは size で変えます。使いどころは Foundations の「余白と大きさ」にあります。',
          en: 'Change the height with size. Foundations / Spacing explains when to use each.',
        }}
      >
        <div className="flex flex-wrap items-center gap-3">
          <Button size="xs">xs</Button>
          <Button size="sm">sm</Button>
          <Button>default</Button>
          <Button size="lg">lg</Button>
          <Button
            size="icon"
            variant="outline"
            aria-label={t({ ja: '検索', en: 'Search' })}
          >
            <Search />
          </Button>
        </div>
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
