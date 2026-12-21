import { Checkbox } from '@/components/ui/checkbox'
import { Field, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Code,
  DocPage,
  DocSection,
  Example,
  Examples,
  Rules,
  useT,
  type Text,
} from '../../docs/DocKit'

const WHEN: Text[] = [
  {
    ja: '入力の部品(Input、Textarea、Select、Checkbox、RadioGroup、Switch)に名前を付けるときに使います。',
    en: 'Use a label to name a form control: Input, Textarea, Select, Checkbox, RadioGroup or Switch.',
  },
  {
    ja: 'フォームの中では FieldLabel を使います。FieldLabel は Label に Field 用の見た目を足したもので、説明やエラーと並べられます。',
    en: 'Inside forms use FieldLabel. It is Label with the styling Field needs, and it sits with the description and the error.',
  },
  {
    ja: 'Label をそのまま使うのは、表の上の絞り込みのように、Field を使わずに部品を 1 つだけ置く場所です。',
    en: 'Use Label on its own where a single control stands without Field, such as a filter above a table.',
  },
  {
    ja: '入力の部品に結び付かない見出しには使いません。見出しの要素を使います。',
    en: 'Do not use it for a heading that names no control. Use a heading element.',
  },
]

const BEHAVIOR: Text[] = [
  {
    ja: 'Label は label 要素をそのまま出します。htmlFor などの属性はそのまま渡ります。variant と size はありません。',
    en: 'Label renders a plain label element and passes attributes such as htmlFor straight through. It has no variant or size.',
  },
  {
    ja: '字は text-sm の font-medium です。中にアイコンなどを置くと、横に gap-2 で並びます。',
    en: 'The text is text-sm and font-medium. Children such as an icon line up in a row with gap-2.',
  },
  {
    ja: 'group クラスと data-disabled="true" の付いた親の中では薄くなり、押しても反応しなくなります。',
    en: 'Inside a parent with the group class and data-disabled="true" it fades and ignores the pointer.',
  },
]

const WORDING: Text[] = [
  {
    ja: '入れるもの・選ぶものの名前を名詞で書きます(「メールアドレス」「権限」)。',
    en: 'Write a noun for what is entered or chosen: “Email”, “Role”.',
  },
  {
    ja: '末尾に「:」を付けません。「入力してください」も付けません。',
    en: 'Do not end it with a colon, and do not add “Please enter”.',
  },
  {
    ja: '短くします。補足はラベルに入れず、FieldDescription に書きます。',
    en: 'Keep it short. Put extra detail in FieldDescription, not in the label.',
  },
  {
    ja: '英語は文頭だけ大文字にします(Display name)。',
    en: 'Use sentence case in English (Display name).',
  },
]

const A11Y: Text[] = [
  {
    ja: 'htmlFor に、名前を付ける部品の id を渡します。これで読み上げに名前が伝わり、ラベルを押すと部品にフォーカスが移ります。',
    en: 'Pass the id of the control to htmlFor. Screen readers then announce the name, and pressing the label focuses the control.',
  },
  {
    ja: 'Checkbox、RadioGroupItem、Switch は、ラベルを押すと切り替わります。',
    en: 'Pressing the label of a Checkbox, RadioGroupItem or Switch toggles it.',
  },
  {
    ja: 'Select では、SelectTrigger に id を付けて htmlFor と同じにします。',
    en: 'For Select, put the id on SelectTrigger and match it with htmlFor.',
  },
  {
    ja: 'placeholder はラベルの代わりになりません。見えるラベルを置けない場所では、部品に aria-label を付けます。',
    en: 'A placeholder does not replace a label. Where a visible label does not fit, put aria-label on the control.',
  },
  {
    ja: 'ラベルの字は select-none なので、ドラッグで選べません。',
    en: 'The label text is select-none, so it cannot be selected by dragging.',
  },
]

const CODE = `import { Field, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

<Field>
  <FieldLabel htmlFor="display-name">Display name</FieldLabel>
  <Input id="display-name" />
</Field>

<div className="flex items-center gap-2">
  <Label htmlFor="keyword">Keyword</Label>
  <Input id="keyword" type="search" />
</div>`

export function LabelGuide() {
  const t = useT()
  return (
    <DocPage
      title={{ ja: 'ラベル', en: 'Label' }}
      lead={{
        ja: '入力の部品に名前を付ける部品です。',
        en: 'The name of a form control.',
      }}
    >
      <DocSection title={{ ja: 'いつ使うか', en: 'When to use' }}>
        <Rules items={WHEN} />
      </DocSection>

      <DocSection title={{ ja: '動き', en: 'Behavior' }}>
        <Rules items={BEHAVIOR} />
      </DocSection>

      <DocSection title={{ ja: 'よい例とよくない例', en: 'Do and don’t' }}>
        <Examples>
          <Example
            kind="do"
            caption={{
              ja: '入れるものの名前を、短く簡潔に書きます。',
              en: 'Keep the label short and concise.',
            }}
            source={{
              label: 'Carbon — Text input',
              href: 'https://carbondesignsystem.com/components/text-input/usage/',
            }}
          >
            <Field className="w-64">
              <FieldLabel htmlFor="label-guide-name-do">
                {t({ ja: '表示名', en: 'Display name' })}
              </FieldLabel>
              <Input id="label-guide-name-do" />
            </Field>
          </Example>
          <Example
            kind="dont"
            caption={{
              ja: 'ラベルの後ろに「:」を付けず、文にもしません。',
              en: 'Do not put a colon after the label, and do not make it a sentence.',
            }}
            source={{
              label: 'Carbon — Text input',
              href: 'https://carbondesignsystem.com/components/text-input/usage/',
            }}
          >
            <Field className="w-64">
              <FieldLabel htmlFor="label-guide-name-dont">
                {t({
                  ja: '表示名を入力してください:',
                  en: 'Please enter your display name:',
                })}
              </FieldLabel>
              <Input id="label-guide-name-dont" />
            </Field>
          </Example>
          <Example
            kind="do"
            caption={{
              ja: 'Field を使わない場所では、Label と部品を htmlFor と id で結びます。',
              en: 'Outside Field, tie Label to the control with htmlFor and id.',
            }}
            source={{
              label: 'MDN — <label>',
              href: 'https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/label',
            }}
          >
            <div className="flex w-64 items-center gap-2">
              <Label htmlFor="label-guide-keyword-do" className="shrink-0">
                {t({ ja: 'キーワード', en: 'Keyword' })}
              </Label>
              <Input id="label-guide-keyword-do" type="search" />
            </div>
          </Example>
          <Example
            kind="dont"
            caption={{
              ja: 'Label を見出しの代わりに使いません。結び付く部品がないラベルは、押しても何も起きません。',
              en: 'Do not use Label as a heading. A label tied to no control does nothing when pressed.',
            }}
            source={{
              label: 'MDN — <label>',
              href: 'https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/label',
            }}
          >
            <div className="flex w-64 flex-col gap-3">
              <Label>
                {t({ ja: '通知の設定', en: 'Notification settings' })}
              </Label>
              <div className="flex items-center gap-2">
                <Checkbox id="label-guide-heading-dont" defaultChecked />
                <Label htmlFor="label-guide-heading-dont">
                  {t({ ja: 'コメント', en: 'Comments' })}
                </Label>
              </div>
            </div>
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
