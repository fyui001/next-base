import { CommandIcon } from 'lucide-react'
import { Kbd, KbdGroup } from '@/components/ui/kbd'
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
    ja: 'キーボードのキーや組み合わせを、説明やメニューの中で見せるときに使います。',
    en: 'Use it to show a key or a key combination in help text or in a menu.',
  },
  {
    ja: 'ボタンの代わりにはしません。Kbd は押せません。',
    en: 'Do not use it as a button. A Kbd cannot be pressed.',
  },
  {
    ja: 'コードや値を見せたいときは code 要素を使います。Kbd はキーだけに使います。',
    en: 'For code or values, use a code element. Kbd is for keys only.',
  },
]

const PARTS: { name: string; use: Text }[] = [
  {
    name: 'Kbd',
    use: {
      ja: 'キー 1 つ。kbd 要素です。アイコンも置けます',
      en: 'One key. It is a kbd element and can hold an icon',
    },
  },
  {
    name: 'KbdGroup',
    use: {
      ja: '同時に押すキーの組み合わせ。外側も kbd 要素になります',
      en: 'A combination of keys pressed together. The wrapper is a kbd element too',
    },
  },
]

const WORDING: Text[] = [
  {
    ja: 'キーの名前はキーボードの刻印に合わせます(Ctrl、Shift、Esc、Enter)。',
    en: 'Name keys as printed on the keyboard: Ctrl, Shift, Esc, Enter.',
  },
  {
    ja: 'Mac と Windows で違うキーは、画面を見ている人の機械に合わせて出し分けます。',
    en: 'When a key differs between Mac and Windows, show the one for the visitor’s machine.',
  },
  {
    ja: '組み合わせの間に「+」を置くかは、画面の中で揃えます。',
    en: 'Whether a “+” goes between keys, keep it the same across the screen.',
  },
]

const A11Y: Text[] = [
  {
    ja: 'kbd 要素は、スクリーンリーダーではふつうの文字として読まれます。中の文字がそのまま名前です。',
    en: 'Screen readers read a kbd element as ordinary text. Its text is all it says.',
  },
  {
    ja: 'アイコンだけのキーには、アイコンに aria-hidden を付け、sr-only の文字でキーの名前を添えます。kbd に aria-label は付けません(役割の無い要素では、読まれないことがあります)。',
    en: 'For a key shown only as an icon, hide the icon with aria-hidden and add the key name as sr-only text. Do not put aria-label on the kbd; on an element with no role, the label may not be read.',
  },
  {
    ja: '飾りの「+」には aria-hidden を付けると、「Ctrl K」と短く読まれます。',
    en: 'Mark a decorative “+” with aria-hidden so it is read simply as “Ctrl K”.',
  },
  {
    ja: 'Kbd は pointer-events: none なので、ツールチップを付けても反応しません。',
    en: 'Kbd has pointer-events: none, so a tooltip attached to it never opens.',
  },
]

const CODE = `import { Kbd, KbdGroup } from '@/components/ui/kbd'

<p>Press <Kbd>Esc</Kbd> to close.</p>

<KbdGroup>
  <Kbd>Ctrl</Kbd>
  <span aria-hidden>+</span>
  <Kbd>K</Kbd>
</KbdGroup>

<Kbd>
  <CommandIcon aria-hidden />
  <span className="sr-only">Command</span>
</Kbd>`

export function KbdGuide() {
  const t = useT()
  return (
    <DocPage
      title={{ ja: 'キー表示', en: 'Kbd' }}
      lead={{
        ja: 'キーボードのキーを、小さな札の形で見せる部品です。',
        en: 'Shows a keyboard key as a small label.',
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
        <div className="flex flex-wrap items-center gap-6">
          <Kbd>Esc</Kbd>
          <KbdGroup>
            <Kbd>Ctrl</Kbd>
            <span aria-hidden>+</span>
            <Kbd>K</Kbd>
          </KbdGroup>
          <KbdGroup>
            <Kbd>
              <CommandIcon aria-hidden />
              <span className="sr-only">Command</span>
            </Kbd>
            <Kbd>K</Kbd>
          </KbdGroup>
          <p className="text-sm">
            {t({ ja: '検索は ', en: 'Press ' })}
            <Kbd>/</Kbd>
            {t({ ja: ' を押します。', en: ' to search.' })}
          </p>
        </div>
      </DocSection>

      <DocSection title={{ ja: 'よい例とよくない例', en: 'Do and don’t' }}>
        <Examples>
          <Example
            kind="do"
            caption={{
              ja: 'キーの名前を、キーボードの刻印のとおりに書きます。',
              en: 'Write key names as printed on the keyboard.',
            }}
          >
            <KbdGroup>
              <Kbd>Shift</Kbd>
              <span aria-hidden>+</span>
              <Kbd>Enter</Kbd>
            </KbdGroup>
          </Example>
          <Example
            kind="dont"
            caption={{
              ja: '文や言葉を Kbd に入れません。キーではないものがキーに見えます。',
              en: 'Do not put sentences or words in a Kbd. Things that are not keys start to look like keys.',
            }}
          >
            <Kbd>{t({ ja: '保存する', en: 'Save the file' })}</Kbd>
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
