import { Label } from '@/components/ui/label'
import { TagInput } from '@/components/ui/tag-input'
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
    ja: 'ラベルやキーワードのように、短い言葉をいくつでも付けられる値に使います。決まった候補に無い言葉も入れられます。',
    en: 'Use it for a value made of any number of short words, such as labels or keywords. Words that are not among the suggestions can be added too.',
  },
  {
    ja: '選べるものが決まっていて、自由な言葉を入れさせたくないときは、Combobox の複数選択を使います。',
    en: 'When the choices are fixed and free words must not be added, use the multiple Combobox.',
  },
  {
    ja: '候補が 5 個くらいまでなら、Checkbox を並べたほうが一目で選べます。',
    en: 'With about five choices or fewer, a row of Checkbox is quicker to scan.',
  },
]

const PROPS: { name: string; use: Text }[] = [
  {
    name: 'value / onValueChange',
    use: {
      ja: 'タグの配列(string[])。defaultValue でも始められます。同じ言葉は 2 回入りません',
      en: 'The tags as string[]. defaultValue also works. The same word is not added twice',
    },
  },
  {
    name: 'suggestions',
    use: {
      ja: '候補の一覧。打った文字で絞り込んだものが下に出ます。無いときは一覧を出しません',
      en: 'A list of suggestions, filtered by what is typed and shown below. Without it, no list appears',
    },
  },
  {
    name: 'labels',
    use: {
      ja: 'タグのまとまりの名前、外すボタンの名前、タグと入力欄の操作の説明、候補が無いときの文',
      en: 'The name of the tag group, the remove button name, the help for the tags and the input, and the text when nothing matches',
    },
  },
  {
    name: 'id / aria-label',
    use: {
      ja: '入力欄の id。Label の htmlFor に同じ値を渡すか、aria-label を渡します',
      en: 'The input’s id. Pass the same value to htmlFor on a Label, or pass aria-label',
    },
  },
]

const KEYS: { name: string; use: Text }[] = [
  {
    name: 'Enter / ,',
    use: {
      ja: '打った言葉をタグにします。候補を矢印キーで選んでいるときの Enter は、その候補を足します',
      en: 'Turns the typed word into a tag. With a suggestion highlighted by the arrow keys, Enter adds that suggestion',
    },
  },
  {
    name: 'Backspace',
    use: {
      ja: '入力欄が空のとき、最後のタグを外します',
      en: 'With the input empty, removes the last tag',
    },
  },
  {
    name: '← / →',
    use: {
      ja: '入力欄の先頭から ← でタグへ移り、タグの間を動きます。タグの上で Backspace か Delete を押すと外れます',
      en: 'From the start of the input, ← moves onto the tags and between them. Backspace or Delete on a tag removes it',
    },
  },
]

const WORDING: Text[] = [
  {
    ja: 'ラベルは付けるものを名詞で書きます(「ラベル」「キーワード」)。',
    en: 'Label it with a noun for what is attached: “Labels”, “Keywords”.',
  },
  {
    ja: 'プレースホルダーには、まだ何も無いときの動作を書きます(「ラベルを足す」)。タグがあると消えます。',
    en: 'Use the placeholder for what to do when there is nothing yet: “Add a label”. It disappears once a tag exists.',
  },
  {
    ja: 'タグの言葉は短くします。長いタグは途中で切れます。',
    en: 'Keep tags short; long tags are cut off.',
  },
]

const A11Y: Text[] = [
  {
    ja: '入力欄は combobox として読まれ、いくつ付いているか、Enter かカンマで足せること、先頭から ← でタグへ移れることが説明として読まれます(labels.inputHint)。',
    en: 'The input is read as a combobox, with a description of how many tags there are, that Enter or a comma adds one, and that ← from the start reaches the tags (labels.inputHint).',
  },
  {
    ja: 'タグの外すボタンには「Remove タグ名」の名前が付きます。labels.remove で画面の言葉にします。',
    en: 'Each remove button is named “Remove tag”. Put it in the screen’s language with labels.remove.',
  },
  {
    ja: '日本語の変換を確定する Enter ではタグになりません。',
    en: 'The Enter that confirms an IME conversion does not add a tag.',
  },
  {
    ja: 'エラーのときは aria-invalid と、理由の文を指す aria-describedby を渡します。',
    en: 'When invalid, pass aria-invalid and aria-describedby pointing at the reason.',
  },
]

const CODE = `import { Label } from '@/components/ui/label'
import { TagInput } from '@/components/ui/tag-input'

<Label htmlFor="labels">Labels</Label>
<TagInput
  id="labels"
  value={labels}
  onValueChange={setLabels}
  suggestions={['Design', 'Engineering', 'Sales']}
  placeholder="Add a label"
/>`

export function TagInputGuide() {
  const t = useT()
  return (
    <DocPage
      title={{ ja: 'タグの入力', en: 'Tag input' }}
      lead={{
        ja: '短い言葉を打って、タグとしていくつでも付ける入力欄です。動きは Base UI の Combobox(複数選択)、自由な言葉を足す動きと見た目は next-base が書いています。',
        en: 'A field for typing short words and attaching any number of them as tags. Base UI’s Combobox in multiple mode supplies the behavior; next-base adds free words and writes the look.',
      }}
    >
      <DocSection title={{ ja: 'いつ使うか', en: 'When to use' }}>
        <Rules items={WHEN} />
      </DocSection>

      <DocSection title={{ ja: '指定', en: 'Props' }}>
        <DocTable
          head={[
            { ja: '名前', en: 'Name' },
            { ja: '役目', en: 'Role' },
          ]}
        >
          {PROPS.map((prop) => (
            <tr key={prop.name}>
              <td>
                <TokenName>{prop.name}</TokenName>
              </td>
              <td>{t(prop.use)}</td>
            </tr>
          ))}
        </DocTable>
      </DocSection>

      <DocSection title={{ ja: '種類', en: 'Kinds' }}>
        <div className="grid gap-6 sm:grid-cols-2">
          <div className="grid gap-2">
            <Label htmlFor="guide-tags-free">
              {t({ ja: '自由な言葉', en: 'Free words' })}
            </Label>
            <TagInput
              id="guide-tags-free"
              defaultValue={['urgent', 'billing']}
              placeholder={t({ ja: 'ラベルを足す', en: 'Add a label' })}
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="guide-tags-suggest">
              {t({ ja: '候補つき', en: 'With suggestions' })}
            </Label>
            <TagInput
              id="guide-tags-suggest"
              suggestions={['Design', 'Engineering', 'Marketing', 'Sales']}
              placeholder={t({ ja: 'チームを足す', en: 'Add a team' })}
            />
          </div>
        </div>
      </DocSection>

      <DocSection title={{ ja: 'キー操作', en: 'Keys' }}>
        <DocTable
          head={[
            { ja: 'キー', en: 'Key' },
            { ja: '動き', en: 'Action' },
          ]}
        >
          {KEYS.map((key) => (
            <tr key={key.name}>
              <td>
                <TokenName>{key.name}</TokenName>
              </td>
              <td>{t(key.use)}</td>
            </tr>
          ))}
        </DocTable>
      </DocSection>

      <DocSection title={{ ja: '状態', en: 'States' }}>
        <div className="grid gap-6 sm:grid-cols-2">
          <div className="grid gap-2">
            <Label htmlFor="guide-tags-disabled">
              {t({ ja: '使えない', en: 'Disabled' })}
            </Label>
            <TagInput
              id="guide-tags-disabled"
              defaultValue={['archived']}
              disabled
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="guide-tags-invalid">
              {t({ ja: 'エラー', en: 'Invalid' })}
            </Label>
            <TagInput id="guide-tags-invalid" aria-invalid />
          </div>
        </div>
      </DocSection>

      <DocSection title={{ ja: 'よい例とよくない例', en: 'Do and don’t' }}>
        <Examples>
          <Example
            kind="do"
            caption={{
              ja: '短い言葉をタグにします。',
              en: 'Keep each tag to a short word.',
            }}
            source={{
              label: 'Carbon Design System — Tag usage',
              href: 'https://carbondesignsystem.com/components/tag/usage/',
            }}
          >
            <TagInput
              aria-label={t({ ja: 'キーワード', en: 'Keywords' })}
              defaultValue={['recipe', 'vegan', 'quick']}
              className="w-64"
            />
          </Example>
          <Example
            kind="dont"
            caption={{
              ja: '長い文のタグは、途中で切れます。',
              en: 'A long tag gets cut off.',
            }}
            source={{
              label: 'Carbon Design System — Tag usage',
              href: 'https://carbondesignsystem.com/components/tag/usage/',
            }}
          >
            <TagInput
              aria-label={t({ ja: 'メモ', en: 'Notes' })}
              defaultValue={[
                'Call the customer back before Friday about the refund',
              ]}
              className="w-64"
            />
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
