import { Checkbox } from '@/components/ui/checkbox'
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from '@/components/ui/field'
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
    ja: 'フォームの 1 項目(ラベル、入力の部品、説明、エラー)をひとまとめにするときに使います。',
    en: 'Use a field to hold one form item together: its label, control, description and error.',
  },
  {
    ja: 'フォームの入力の部品は、どれも Field の中に置きます。間隔と、エラーのときの色がそろいます。',
    en: 'Put every form control inside a Field. Spacing and the error color then stay consistent.',
  },
  {
    ja: '表の上の絞り込みのように、説明もエラーもない部品 1 つだけの場所では、Label と部品だけで足ります。',
    en: 'Where a single control has no description and no error, such as a filter above a table, Label and the control are enough.',
  },
  {
    ja: 'react-hook-form と使うときは、Controller の render の中に Field を置きます。実例は components/forms/ExampleForm.tsx です。',
    en: 'With react-hook-form, put Field inside the render of Controller. components/forms/ExampleForm.tsx is the working example.',
  },
]

const PARTS: { name: string; use: Text }[] = [
  {
    name: 'Field',
    use: {
      ja: '1 項目の入れ物です。orientation で並べ方を決めます。data-invalid を付けると、中の字が destructive の色になります',
      en: 'The container of one item. orientation sets the layout. With data-invalid its text takes the destructive color',
    },
  },
  {
    name: 'FieldLabel',
    use: {
      ja: '項目の名前です。Label と同じく htmlFor を受け取ります',
      en: 'The name of the item. Takes htmlFor, as Label does',
    },
  },
  {
    name: 'FieldDescription',
    use: {
      ja: '補足の説明です。muted-foreground の色で出ます',
      en: 'Supporting text, in the muted-foreground color',
    },
  },
  {
    name: 'FieldError',
    use: {
      ja: 'エラー文です。children か errors を渡します。どちらも空なら何も出しません',
      en: 'The error message. Takes children or errors, and renders nothing when both are empty',
    },
  },
  {
    name: 'FieldContent',
    use: {
      ja: '横並びの Field の中で、ラベルと説明を縦にまとめます',
      en: 'Stacks the label and the description inside a horizontal Field',
    },
  },
  {
    name: 'FieldTitle',
    use: {
      ja: 'ラベルと同じ見た目の div です。label 要素にできない見出しに使います',
      en: 'A div that looks like the label, for a title that cannot be a label element',
    },
  },
  {
    name: 'FieldGroup',
    use: {
      ja: 'Field を縦に gap-6 で並べます。フォーム全体をこれで包みます',
      en: 'Stacks Fields with gap-6. Wrap the whole form in it',
    },
  },
  {
    name: 'FieldSet / FieldLegend',
    use: {
      ja: '関係のある項目をまとめる fieldset と、その見出しです。FieldLegend の variant は legend(初期値)と label です',
      en: 'A fieldset for related items and its heading. variant on FieldLegend is legend (default) or label',
    },
  },
  {
    name: 'FieldSeparator',
    use: {
      ja: '項目の間の線です。children を渡すと、線の真ん中に字が出ます',
      en: 'A line between items. Children appear as text in the middle of the line',
    },
  },
]

const ORIENTATIONS: { name: string; use: Text }[] = [
  {
    name: 'vertical',
    use: {
      ja: '初期値です。ラベル、部品、説明、エラーを上から順に並べます。Input、Textarea、Select に使います',
      en: 'The default. Label, control, description and error from top to bottom. For Input, Textarea and Select',
    },
  },
  {
    name: 'horizontal',
    use: {
      ja: '部品とラベルを横に並べます。Checkbox、RadioGroupItem、Switch と、ボタンの行に使います',
      en: 'Control and label side by side. For Checkbox, RadioGroupItem, Switch and rows of buttons',
    },
  },
  {
    name: 'responsive',
    use: {
      ja: 'FieldGroup の幅が 28rem(コンテナークエリの @md)より狭いときは縦、それ以上のときは横に並べます。FieldGroup の中で使います',
      en: 'Vertical while the FieldGroup is narrower than 28rem (the @md container query), horizontal from there up. Use it inside a FieldGroup',
    },
  },
]

const WORDING: Text[] = [
  {
    ja: 'ラベルは名詞で短く書きます。書き方は Label のページにあります。',
    en: 'Keep the label a short noun. The Label page has the rules.',
  },
  {
    ja: '説明には、形式、字数、だれに見えるかなど、入力の前に知っておきたいことを 1 文で書きます。',
    en: 'In the description, write in one sentence what people need to know before typing: format, length, who sees it.',
  },
  {
    ja: 'エラー文は、何が違うかと、どう直すかを書きます。「2 字以上で入力してください」のように書き、「エラーです」「不正な値です」は使いません。',
    en: 'An error message says what is wrong and how to fix it: “Use at least 2 characters”, not “Error” or “Invalid value”.',
  },
  {
    ja: 'エラーが出ているあいだも、説明は消しません。',
    en: 'Keep the description visible while the error shows.',
  },
]

const A11Y: Text[] = [
  {
    ja: 'FieldLabel の htmlFor と部品の id を同じにします。',
    en: 'Match htmlFor on FieldLabel with id on the control.',
  },
  {
    ja: 'エラーのときは、Field に data-invalid を、部品に aria-invalid を付けます。data-invalid は見た目だけを変えるので、両方が要ります。',
    en: 'On error set data-invalid on Field and aria-invalid on the control. data-invalid only changes the look, so both are needed.',
  },
  {
    ja: 'FieldError は role="alert" なので、出た時点で読み上げられます。',
    en: 'FieldError has role="alert", so it is announced when it appears.',
  },
  {
    ja: 'FieldDescription と FieldError は、部品に自動では結び付きません。読み上げで部品と一緒に読ませたいときは、それぞれに id を付け、部品の aria-describedby に渡します。',
    en: 'FieldDescription and FieldError are not tied to the control automatically. To have them read with the control, give each an id and pass the ids to aria-describedby on the control.',
  },
  {
    ja: 'Field は role="group" の div です。関係のある項目をまとめるときは FieldSet と FieldLegend を使うと、fieldset と legend になります。',
    en: 'Field is a div with role="group". To group related items use FieldSet and FieldLegend, which render fieldset and legend.',
  },
]

const CODE = `import { Controller } from 'react-hook-form'
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from '@/components/ui/field'
import { Input } from '@/components/ui/input'

<FieldGroup>
  <Controller
    control={form.control}
    name="username"
    render={({ field, fieldState }) => (
      <Field data-invalid={fieldState.invalid}>
        <FieldLabel htmlFor="username">Username</FieldLabel>
        <Input {...field} id="username" aria-invalid={fieldState.invalid} />
        <FieldDescription>This is your public display name.</FieldDescription>
        {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
      </Field>
    )}
  />
</FieldGroup>`

export function FieldGuide() {
  const t = useT()
  return (
    <DocPage
      title={{ ja: 'フィールド', en: 'Field' }}
      lead={{
        ja: 'フォームの 1 項目を、ラベル・入力の部品・説明・エラーでひとまとめにする部品です。',
        en: 'Holds one form item together: label, control, description and error.',
      }}
    >
      <DocSection title={{ ja: 'いつ使うか', en: 'When to use' }}>
        <Rules items={WHEN} />
      </DocSection>

      <DocSection title={{ ja: '部品', en: 'Parts' }}>
        <DocTable
          head={[
            { ja: '部品', en: 'Part' },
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

      <DocSection
        title={{ ja: '並べ方', en: 'Orientation' }}
        lead={{
          ja: 'Field の orientation で、ラベルと部品の並べ方を決めます。',
          en: 'orientation on Field sets how the label and the control are laid out.',
        }}
      >
        <div className="grid gap-6 sm:grid-cols-2">
          <Field>
            <FieldLabel htmlFor="field-guide-vertical">
              {t({ ja: '表示名', en: 'Display name' })}
            </FieldLabel>
            <Input id="field-guide-vertical" />
            <FieldDescription>
              {t({
                ja: 'ほかの人に見える名前です。',
                en: 'Other people see this name.',
              })}
            </FieldDescription>
          </Field>
          <Field orientation="horizontal">
            <Checkbox id="field-guide-horizontal" />
            <FieldLabel htmlFor="field-guide-horizontal">
              {t({ ja: 'お知らせをメールで受け取る', en: 'Email me updates' })}
            </FieldLabel>
          </Field>
        </div>
        <DocTable
          head={[
            { ja: 'orientation', en: 'orientation' },
            { ja: '使いどころ', en: 'Use' },
          ]}
        >
          {ORIENTATIONS.map((item) => (
            <tr key={item.name}>
              <td>
                <TokenName>{item.name}</TokenName>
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
            source={{
              label: 'shadcn/ui — Field',
              href: 'https://ui.shadcn.com/docs/components/field',
            }}
            caption={{
              ja: 'ラベル、部品、説明、エラーの順に並べます。エラー文は直し方を書きます。',
              en: 'Label, control, description, error, in that order. The error says how to fix it.',
            }}
          >
            <Field data-invalid className="w-64">
              <FieldLabel htmlFor="field-guide-error-do">
                {t({ ja: 'ユーザー名', en: 'Username' })}
              </FieldLabel>
              <Input id="field-guide-error-do" aria-invalid defaultValue="a" />
              <FieldDescription>
                {t({
                  ja: 'ほかの人に見える名前です。',
                  en: 'Other people see this name.',
                })}
              </FieldDescription>
              <FieldError>
                {t({
                  ja: '2 字以上で入力してください。',
                  en: 'Use at least 2 characters.',
                })}
              </FieldError>
            </Field>
          </Example>
          <Example
            kind="dont"
            source={{
              label: 'shadcn/ui — Field',
              href: 'https://ui.shadcn.com/docs/components/field',
            }}
            caption={{
              ja: 'Field に data-invalid を付け忘れると、エラーなのにラベルの色が変わりません。部品の aria-invalid と両方を付けます。',
              en: 'Without data-invalid on Field the label keeps its color during an error. Set it together with aria-invalid on the control.',
            }}
          >
            <Field className="w-64">
              <FieldLabel htmlFor="field-guide-error-dont">
                {t({ ja: 'ユーザー名', en: 'Username' })}
              </FieldLabel>
              <Input
                id="field-guide-error-dont"
                aria-invalid
                defaultValue="a"
              />
              <FieldError>{t({ ja: 'エラーです。', en: 'Error.' })}</FieldError>
            </Field>
          </Example>
          <Example
            kind="do"
            source={{
              label: 'shadcn/ui — Field',
              href: 'https://ui.shadcn.com/docs/components/field',
            }}
            caption={{
              ja: '項目は FieldGroup で包み、間隔を任せます。',
              en: 'Wrap the items in FieldGroup and let it set the spacing.',
            }}
          >
            <FieldGroup className="w-64">
              <Field>
                <FieldLabel htmlFor="field-guide-group-name-do">
                  {t({ ja: '名前', en: 'Name' })}
                </FieldLabel>
                <Input id="field-guide-group-name-do" />
              </Field>
              <Field>
                <FieldLabel htmlFor="field-guide-group-mail-do">
                  {t({ ja: 'メールアドレス', en: 'Email' })}
                </FieldLabel>
                <Input id="field-guide-group-mail-do" type="email" />
              </Field>
            </FieldGroup>
          </Example>
          <Example
            kind="dont"
            source={{
              label: 'Nielsen Norman Group — Form Design: White Space',
              href: 'https://www.nngroup.com/articles/form-design-white-space/',
            }}
            caption={{
              ja: '項目を間隔なしで積むと、どのラベルがどの入力欄のものか分かりにくくなります。',
              en: 'Items stacked with no gap make it hard to tell which label belongs to which input.',
            }}
          >
            <div className="flex w-64 flex-col">
              <Field>
                <FieldLabel htmlFor="field-guide-group-name-dont">
                  {t({ ja: '名前', en: 'Name' })}
                </FieldLabel>
                <Input id="field-guide-group-name-dont" />
              </Field>
              <Field>
                <FieldLabel htmlFor="field-guide-group-mail-dont">
                  {t({ ja: 'メールアドレス', en: 'Email' })}
                </FieldLabel>
                <Input id="field-guide-group-mail-dont" type="email" />
              </Field>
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
