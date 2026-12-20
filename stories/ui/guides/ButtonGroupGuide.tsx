import { ChevronDownIcon, MinusIcon, PlusIcon, SearchIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  ButtonGroup,
  ButtonGroupSeparator,
  ButtonGroupText,
} from '@/components/ui/button-group'
import { Input } from '@/components/ui/input'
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
    ja: '同じものに対する操作を、つないだ 1 本のボタンの列にまとめるときに使います。メッセージの「アーカイブ・報告・後で」、増やす・減らすのボタン、保存と保存の別の方法などです。',
    en: 'Use it to join actions on the same thing into one connected row: archive / report / snooze on a message, increase and decrease, save with a menu of other ways to save.',
  },
  {
    ja: '入力欄の前後に文字やボタンを付けるとき(https:// と URL、検索の欄と検索のボタン)にも使えます。',
    en: 'It also attaches text or a button to an input: https:// before a URL, a search button after the search field.',
  },
  {
    ja: '押した状態が残る切り替えは ToggleGroup を使います。ButtonGroup のボタンは押すたびに操作をするだけです。',
    en: 'For switches that stay pressed, use ToggleGroup. Buttons in a ButtonGroup only perform an action each time.',
  },
  {
    ja: '関係の薄いボタンはつながず、間をあけて並べます。',
    en: 'Do not join unrelated buttons; place them apart.',
  },
]

const PARTS: { name: string; use: Text }[] = [
  {
    name: 'ButtonGroup',
    use: {
      ja: '全体。role="group" を持ちます。orientation に horizontal か vertical を渡します。中に ButtonGroup を入れると、まとまりの間があきます',
      en: 'The whole row, with role="group". orientation is horizontal or vertical. A ButtonGroup nested inside leaves a gap between the groups',
    },
  },
  {
    name: 'ButtonGroupText',
    use: {
      ja: 'ボタンの形をした文字の箱。render に label を渡すと、隣の入力欄のラベルになります',
      en: 'A text box shaped like a button. Pass a label through render to make it the label of the input next to it',
    },
  },
  {
    name: 'ButtonGroupSeparator',
    use: {
      ja: '塗りのボタンの間に引く線。枠の無いボタンどうしの境目を見せます',
      en: 'A line between filled buttons, showing the edge between buttons that have no border',
    },
  },
]

const KINDS: { name: string; use: Text }[] = [
  {
    name: 'horizontal',
    use: {
      ja: '既定。横につなぎ、両端だけ角を丸めます',
      en: 'The default. Joined side by side, with only the outer corners rounded',
    },
  },
  {
    name: 'vertical',
    use: {
      ja: '縦につなぎます。地図の拡大・縮小など',
      en: 'Joined top to bottom, as with zoom in / zoom out on a map',
    },
  },
]

const WORDING: Text[] = [
  {
    ja: 'ButtonGroup に aria-label で、何の操作のまとまりかを書きます(「メッセージの操作」)。',
    en: 'Give the ButtonGroup an aria-label that says what the actions are for: “Message actions”.',
  },
  {
    ja: '各ボタンは動詞で短く書きます。アイコンだけのボタンには aria-label を付けます。',
    en: 'Label each button with a short verb. Icon-only buttons take an aria-label.',
  },
]

const A11Y: Text[] = [
  {
    ja: 'ButtonGroup は role="group" です。aria-label を付けると、スクリーンリーダーがまとまりの名前を読みます。',
    en: 'ButtonGroup has role="group". With aria-label, screen readers announce the name of the group.',
  },
  {
    ja: 'キーボードの動きは中のボタンのままで、Tab で 1 つずつ移ります。矢印キーで移る形にしたいなら Toolbar を使います(next-base にはまだありません)。',
    en: 'Keyboard behavior is that of the buttons inside: Tab moves one by one. For arrow-key movement, use a toolbar (next-base does not have one yet).',
  },
  {
    ja: 'フォーカスが当たったボタンは前に出るので、輪が隣のボタンに隠れません。',
    en: 'The focused button is raised above its neighbours, so its ring is not hidden by them.',
  },
]

const CODE = `import {
  ButtonGroup,
  ButtonGroupSeparator,
  ButtonGroupText,
} from '@/components/ui/button-group'

<ButtonGroup aria-label="Message actions">
  <Button variant="outline">Archive</Button>
  <Button variant="outline">Report</Button>
</ButtonGroup>

<ButtonGroup>
  <ButtonGroupText render={<label htmlFor="site-url" />}>https://</ButtonGroupText>
  <Input id="site-url" />
</ButtonGroup>

<ButtonGroup aria-label="Save options">
  <Button>Save</Button>
  <ButtonGroupSeparator />
  <Button size="icon" aria-label="More save options"><ChevronDownIcon /></Button>
</ButtonGroup>`

export function ButtonGroupGuide() {
  const t = useT()
  return (
    <DocPage
      title={{ ja: 'ボタングループ', en: 'Button group' }}
      lead={{
        ja: '関係のあるボタンや入力欄を、つないだ 1 本の列にまとめる部品です。',
        en: 'Joins related buttons and inputs into one connected row.',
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
        <div className="flex flex-wrap items-start gap-8">
          <ButtonGroup
            aria-label={t({ ja: 'メッセージの操作', en: 'Message actions' })}
          >
            <Button variant="outline">
              {t({ ja: 'アーカイブ', en: 'Archive' })}
            </Button>
            <Button variant="outline">{t({ ja: '報告', en: 'Report' })}</Button>
            <Button variant="outline">{t({ ja: '後で', en: 'Snooze' })}</Button>
          </ButtonGroup>
          <ButtonGroup aria-label={t({ ja: '数量', en: 'Quantity' })}>
            <Button
              variant="outline"
              size="icon"
              aria-label={t({ ja: '減らす', en: 'Decrease' })}
            >
              <MinusIcon />
            </Button>
            <ButtonGroupText>2</ButtonGroupText>
            <Button
              variant="outline"
              size="icon"
              aria-label={t({ ja: '増やす', en: 'Increase' })}
            >
              <PlusIcon />
            </Button>
          </ButtonGroup>
          <ButtonGroup aria-label={t({ ja: '保存の方法', en: 'Save options' })}>
            <Button>{t({ ja: '保存', en: 'Save' })}</Button>
            <ButtonGroupSeparator />
            <Button
              size="icon"
              aria-label={t({
                ja: 'ほかの保存の方法',
                en: 'More save options',
              })}
            >
              <ChevronDownIcon />
            </Button>
          </ButtonGroup>
          <ButtonGroup
            orientation="vertical"
            aria-label={t({ ja: '拡大と縮小', en: 'Zoom' })}
          >
            <Button
              variant="outline"
              size="icon"
              aria-label={t({ ja: '拡大', en: 'Zoom in' })}
            >
              <PlusIcon />
            </Button>
            <Button
              variant="outline"
              size="icon"
              aria-label={t({ ja: '縮小', en: 'Zoom out' })}
            >
              <MinusIcon />
            </Button>
          </ButtonGroup>
        </div>
        <div className="flex flex-wrap items-start gap-8">
          <ButtonGroup>
            <ButtonGroupText render={<label htmlFor="guide-site-url" />}>
              https://
            </ButtonGroupText>
            <Input id="guide-site-url" placeholder="example.com" />
          </ButtonGroup>
          <ButtonGroup aria-label={t({ ja: '検索', en: 'Search' })}>
            <Input
              placeholder={t({ ja: '検索…', en: 'Search…' })}
              aria-label={t({ ja: '検索する言葉', en: 'Search terms' })}
            />
            <Button
              variant="outline"
              size="icon"
              aria-label={t({ ja: '検索', en: 'Search' })}
            >
              <SearchIcon />
            </Button>
          </ButtonGroup>
        </div>
        <DocTable
          head={[
            { ja: 'orientation', en: 'orientation' },
            { ja: '見た目', en: 'Look' },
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

      <DocSection title={{ ja: 'よい例とよくない例', en: 'Do and don’t' }}>
        <Examples>
          <Example
            kind="do"
            caption={{
              ja: '同じメッセージに対する操作をつなぎます。',
              en: 'Join actions on the same message.',
            }}
          >
            <ButtonGroup
              aria-label={t({ ja: 'メッセージの操作', en: 'Message actions' })}
            >
              <Button variant="outline">
                {t({ ja: 'アーカイブ', en: 'Archive' })}
              </Button>
              <Button variant="outline">
                {t({ ja: '後で', en: 'Snooze' })}
              </Button>
            </ButtonGroup>
          </Example>
          <Example
            kind="dont"
            caption={{
              ja: '削除と保存のように重さの違う操作をつなぐと、押し間違えやすくなります。',
              en: 'Joining actions of different weight, such as delete and save, invites the wrong press.',
            }}
          >
            <ButtonGroup>
              <Button variant="outline">{t({ ja: '保存', en: 'Save' })}</Button>
              <Button variant="outline">
                {t({ ja: '削除', en: 'Delete' })}
              </Button>
            </ButtonGroup>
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
