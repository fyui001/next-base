import { BoldIcon, BookmarkIcon, ItalicIcon } from 'lucide-react'
import { Toggle } from '@/components/ui/toggle'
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
    ja: '押すたびにオンとオフが入れ替わるボタンです。太字やミュートのように、その場ですぐ効く切り替えに使います。',
    en: 'A button that switches between on and off each time it is pressed. Use it for a setting that takes effect at once, such as bold or mute.',
  },
  {
    ja: '設定の画面で、保存したあとも残る「有効・無効」には Switch を使います。',
    en: 'For an enabled/disabled setting on a settings screen that persists, use Switch.',
  },
  {
    ja: 'いくつかの切り替えを並べるときや、どれか 1 つを選ぶときは ToggleGroup を使います。',
    en: 'To place several toggles together, or to pick one of a few, use ToggleGroup.',
  },
  {
    ja: '押すと何かが起きるだけで、オンとオフの状態が無いものは Button を使います。',
    en: 'When pressing only does something and there is no on/off state, use Button.',
  },
]

const KINDS: { name: string; use: Text }[] = [
  {
    name: 'default',
    use: {
      ja: '枠なし。ツールバーの中など、まわりに区切りがある場所',
      en: 'No border. Inside a toolbar or anywhere the surroundings already frame it',
    },
  },
  {
    name: 'outline',
    use: {
      ja: '枠あり。単独で置くとき、押せることが分かるように',
      en: 'With a border. When it stands alone, so that it reads as pressable',
    },
  },
]

const SIZES: { name: string; use: Text }[] = [
  {
    name: 'sm',
    use: {
      ja: '高さ 28px。表の行の中など',
      en: '28px tall. Inside table rows',
    },
  },
  {
    name: 'default',
    use: {
      ja: '高さ 32px。Button と同じ',
      en: '32px tall. The same as Button',
    },
  },
  {
    name: 'lg',
    use: {
      ja: '高さ 36px。lg の Button と並べるとき',
      en: '36px tall. Next to a large Button',
    },
  },
]

const STATES: { name: string; look: Text }[] = [
  {
    name: 'aria-pressed="true"',
    look: {
      ja: 'オン。背景が muted になります',
      en: 'On. The background turns muted',
    },
  },
  {
    name: 'focus-visible',
    look: {
      ja: 'キーボードで移ると輪が出ます',
      en: 'Reached with the keyboard, it gets a ring',
    },
  },
  {
    name: 'disabled',
    look: {
      ja: '薄くなり、押せず、Tab でも止まりません',
      en: 'Faded, cannot be pressed, and Tab skips it',
    },
  },
]

const WORDING: Text[] = [
  {
    ja: '名前は、オンのときに効いているものを書きます(「太字」)。押すと何が起きるか(「太字にする」)ではなく、状態の名前にします。',
    en: 'Name it for what is in effect when it is on: “Bold”. Use the name of the state, not the action (“Make bold”).',
  },
  {
    ja: 'オンとオフで名前を変えません。状態は aria-pressed が伝えます。',
    en: 'Do not change the name between on and off. aria-pressed carries the state.',
  },
]

const A11Y: Text[] = [
  {
    ja: 'Toggle は button 要素で、aria-pressed でオンとオフを伝えます。Space と Enter で切り替わります。',
    en: 'Toggle is a button element that reports on and off with aria-pressed. Space and Enter switch it.',
  },
  {
    ja: 'アイコンだけのときは aria-label で名前を付けます。',
    en: 'When it shows only an icon, name it with aria-label.',
  },
  {
    ja: 'オンとオフの違いは背景の色だけです。単独で置くときは outline にして、まわりとの区切りを見えるようにします。',
    en: 'On and off differ only in background color. When it stands alone, use outline so that its edge stays visible.',
  },
]

const CODE = `import { Toggle } from '@/components/ui/toggle'

<Toggle aria-label="Bold" pressed={bold} onPressedChange={setBold}>
  <BoldIcon />
</Toggle>

<Toggle variant="outline">
  <BookmarkIcon data-icon="inline-start" />
  Bookmark
</Toggle>`

export function ToggleGuide() {
  const t = useT()
  return (
    <DocPage
      title={{ ja: 'トグル', en: 'Toggle' }}
      lead={{
        ja: '押すたびにオンとオフが入れ替わるボタンです。動きは Base UI が持っています。',
        en: 'A button that switches between on and off each time it is pressed. Base UI supplies the behavior.',
      }}
    >
      <DocSection title={{ ja: 'いつ使うか', en: 'When to use' }}>
        <Rules items={WHEN} />
      </DocSection>

      <DocSection title={{ ja: '種類', en: 'Kinds' }}>
        <div className="flex flex-wrap items-center gap-4">
          <Toggle aria-label={t({ ja: '太字', en: 'Bold' })}>
            <BoldIcon />
          </Toggle>
          <Toggle
            variant="outline"
            aria-label={t({ ja: '斜体', en: 'Italic' })}
          >
            <ItalicIcon />
          </Toggle>
          <Toggle variant="outline">
            <BookmarkIcon data-icon="inline-start" />
            {t({ ja: 'ブックマーク', en: 'Bookmark' })}
          </Toggle>
        </div>
        <DocTable
          head={[
            { ja: 'variant', en: 'variant' },
            { ja: '使う場面', en: 'Use for' },
          ]}
        >
          {KINDS.map((kind) => (
            <tr key={kind.name}>
              <td>
                <TokenName>{kind.name}</TokenName>
              </td>
              <td>{t(kind.use)}</td>
            </tr>
          ))}
        </DocTable>
      </DocSection>

      <DocSection title={{ ja: '大きさ', en: 'Sizes' }}>
        <div className="flex flex-wrap items-center gap-4">
          {SIZES.map((size) => (
            <Toggle
              key={size.name}
              variant="outline"
              size={size.name as 'sm' | 'default' | 'lg'}
              aria-label={`${t({ ja: '太字', en: 'Bold' })} ${size.name}`}
            >
              <BoldIcon />
            </Toggle>
          ))}
        </div>
        <DocTable
          head={[
            { ja: 'size', en: 'size' },
            { ja: '使う場面', en: 'Use for' },
          ]}
        >
          {SIZES.map((size) => (
            <tr key={size.name}>
              <td>
                <TokenName>{size.name}</TokenName>
              </td>
              <td>{t(size.use)}</td>
            </tr>
          ))}
        </DocTable>
      </DocSection>

      <DocSection title={{ ja: '状態', en: 'States' }}>
        <div className="flex flex-wrap items-center gap-4">
          <Toggle variant="outline">{t({ ja: 'オフ', en: 'Off' })}</Toggle>
          <Toggle variant="outline" defaultPressed>
            {t({ ja: 'オン', en: 'On' })}
          </Toggle>
          <Toggle variant="outline" disabled>
            {t({ ja: '使えない', en: 'Disabled' })}
          </Toggle>
        </div>
        <DocTable
          head={[
            { ja: '属性', en: 'Attribute' },
            { ja: '見た目', en: 'Look' },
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
            caption={{
              ja: '名前は状態の名前のまま変えず、オンとオフは見た目と aria-pressed で伝えます。',
              en: 'Keep the name of the state fixed; show on and off through the look and aria-pressed.',
            }}
            source={{
              label: 'WAI-ARIA APG — Button pattern',
              href: 'https://www.w3.org/WAI/ARIA/apg/patterns/button/',
            }}
          >
            <Toggle variant="outline" defaultPressed>
              <BookmarkIcon data-icon="inline-start" />
              {t({ ja: 'ブックマーク', en: 'Bookmark' })}
            </Toggle>
          </Example>
          <Example
            kind="dont"
            caption={{
              ja: '押すと名前が「付ける」「外す」と入れ替わると、いまの状態なのか次の操作なのか分からなくなります。',
              en: 'If the label flips between “Add” and “Remove”, nobody can tell whether it shows the state or the next action.',
            }}
            source={{
              label: 'WAI-ARIA APG — Button pattern',
              href: 'https://www.w3.org/WAI/ARIA/apg/patterns/button/',
            }}
          >
            <Toggle variant="outline">
              {t({ ja: 'ブックマークを付ける', en: 'Add bookmark' })}
            </Toggle>
            <Toggle variant="outline" defaultPressed>
              {t({ ja: 'ブックマークを外す', en: 'Remove bookmark' })}
            </Toggle>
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
