import { Search } from 'lucide-react'
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  InputGroupText,
} from '@/components/ui/input-group'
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
    ja: '名前、メールアドレス、数値など、1 行で収まる短い内容を書いてもらうときに使います。',
    en: 'Use an input for short content that fits on one line: a name, an email address, a number.',
  },
  {
    ja: '改行のある長い文には Textarea を使います。',
    en: 'Use Textarea for longer text with line breaks.',
  },
  {
    ja: '決まった選択肢から選ぶだけなら、Select か RadioGroup を使います。',
    en: 'Use Select or RadioGroup when people only pick from fixed options.',
  },
  {
    ja: '入力欄の中にアイコン、単位、ボタンを置きたいときは InputGroup を使います。',
    en: 'Use InputGroup to put an icon, a unit or a button inside the box.',
  },
]

const STATES: { name: string; how: string; look: Text }[] = [
  {
    name: 'focus',
    how: 'focus-visible',
    look: {
      ja: '枠が ring の色になり、外側に輪が出ます',
      en: 'The border takes the ring color and a ring appears around it',
    },
  },
  {
    name: 'disabled',
    how: 'disabled',
    look: {
      ja: '薄くなり、押しても反応しません',
      en: 'Fades and ignores the pointer',
    },
  },
  {
    name: 'invalid',
    how: 'aria-invalid',
    look: {
      ja: '枠と輪が destructive の色になります',
      en: 'The border and ring take the destructive color',
    },
  },
]

const GROUP_PARTS: { name: string; use: Text }[] = [
  {
    name: 'InputGroup',
    use: {
      ja: '全体の枠です。枠、フォーカスの輪、エラーの色はここに出ます',
      en: 'The outer box. It draws the border, the focus ring and the error color',
    },
  },
  {
    name: 'InputGroupInput',
    use: {
      ja: '枠のない Input です。InputGroupTextarea は同じ役目の Textarea です',
      en: 'An Input without its own border. InputGroupTextarea is the Textarea version',
    },
  },
  {
    name: 'InputGroupAddon',
    use: {
      ja: 'アイコン、単位、ボタンを置く場所です。align は inline-start(初期値)、inline-end、block-start、block-end から選びます',
      en: 'Holds an icon, a unit or a button. align is inline-start (default), inline-end, block-start or block-end',
    },
  },
  {
    name: 'InputGroupText',
    use: {
      ja: '単位や記号などの短い字です',
      en: 'Short text such as a unit or a symbol',
    },
  },
  {
    name: 'InputGroupButton',
    use: {
      ja: '枠の中に置くボタンです。初期値は variant="ghost"、size="xs" で、size は xs、sm、icon-xs、icon-sm から選びます',
      en: 'A button inside the box. Defaults to variant="ghost" and size="xs"; size is xs, sm, icon-xs or icon-sm',
    },
  },
]

const WORDING: Text[] = [
  {
    ja: 'ラベルは、入れるものの名前を名詞で書きます。「メールアドレス」「表示名」のように書き、「入力してください」は付けません。',
    en: 'Label the input with a noun for what goes in it: “Email”, “Display name”. Do not add “Please enter”.',
  },
  {
    ja: 'placeholder にラベル・注意書き・入力の例を書きません。入力を始めると消え、読めなくなるためです。例や形式は FieldDescription に書きます。',
    en: 'Do not put a label, a hint or an example in the placeholder. It disappears once typing starts. Put examples and formats in FieldDescription.',
  },
  {
    ja: '形式や字数の決まりは、FieldDescription で入力欄の下に書きます。',
    en: 'Put format and length rules below the input with FieldDescription.',
  },
  {
    ja: 'エラー文は、何が違うかと、どう直すかを書きます。「不正な値です」ではなく「メールアドレスの形で入力してください」のように書きます。',
    en: 'An error message says what is wrong and how to fix it: “Enter a valid email address”, not “Invalid value”.',
  },
]

const A11Y: Text[] = [
  {
    ja: '必ずラベルを付けます。FieldLabel の htmlFor と Input の id を同じにすると、ラベルを押しても入力欄に移れます。',
    en: 'Always give the input a label. Match htmlFor on FieldLabel with id on Input so that pressing the label also focuses the input.',
  },
  {
    ja: '見えるラベルを置けない場所(検索欄など)では aria-label で名前を付けます。',
    en: 'Where a visible label does not fit, such as a search box, name the input with aria-label.',
  },
  {
    ja: 'エラーのときは Input に aria-invalid を、Field に data-invalid を付けます。色だけに頼らず、FieldError で理由を字で出します。',
    en: 'On error set aria-invalid on Input and data-invalid on Field. Do not rely on color alone; show the reason in text with FieldError.',
  },
  {
    ja: 'type(email、tel、url、number など)と autoComplete を内容に合わせて指定します。Input は受け取った属性をそのまま input 要素に渡します。',
    en: 'Set type (email, tel, url, number and so on) and autoComplete to match the content. Input passes its attributes straight to the input element.',
  },
  {
    ja: 'InputGroupAddon の中の字やアイコンを押すと、入力欄にフォーカスが移ります。アイコンだけの InputGroupButton には aria-label を付けます。',
    en: 'Pressing text or an icon inside InputGroupAddon focuses the input. Give an icon-only InputGroupButton an aria-label.',
  },
]

const CODE = `import { Search } from 'lucide-react'
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from '@/components/ui/input-group'

<Field data-invalid={invalid}>
  <FieldLabel htmlFor="email">Email</FieldLabel>
  <Input
    id="email"
    type="email"
    autoComplete="email"
    aria-invalid={invalid}
  />
  <FieldDescription>We send the receipt here.</FieldDescription>
  {invalid && <FieldError>Enter a valid email address.</FieldError>}
</Field>

<InputGroup>
  <InputGroupAddon>
    <Search />
  </InputGroupAddon>
  <InputGroupInput type="search" aria-label="Search users" />
</InputGroup>`

export function InputGuide() {
  const t = useT()
  return (
    <DocPage
      title={{ ja: '入力欄', en: 'Input' }}
      lead={{
        ja: '1 行の字や数値を書いてもらう部品です。',
        en: 'A control for one line of text or a number.',
      }}
    >
      <DocSection title={{ ja: 'いつ使うか', en: 'When to use' }}>
        <Rules items={WHEN} />
      </DocSection>

      <DocSection
        title={{ ja: '状態', en: 'States' }}
        lead={{
          ja: 'Input に variant と size はありません。高さは 1 つで、状態は属性で変わります。',
          en: 'Input has no variant or size. It has one height, and attributes change its state.',
        }}
      >
        <DocTable
          head={[
            { ja: '見本', en: 'Sample' },
            { ja: '属性', en: 'Attribute' },
            { ja: '見た目', en: 'Look' },
          ]}
        >
          <tr>
            <td>
              <Input
                aria-label={t({ ja: 'ふつうの状態', en: 'Default state' })}
              />
            </td>
            <td>-</td>
            <td>
              {t({
                ja: 'ふつうの状態です',
                en: 'The default state',
              })}
            </td>
          </tr>
          <tr>
            <td>
              <Input
                disabled
                aria-label={t({ ja: '使えない状態', en: 'Disabled state' })}
                defaultValue="you@example.com"
              />
            </td>
            <td>
              <TokenName>{STATES[1].how}</TokenName>
            </td>
            <td>{t(STATES[1].look)}</td>
          </tr>
          <tr>
            <td>
              <Input
                aria-invalid
                aria-label={t({ ja: 'エラーの状態', en: 'Invalid state' })}
                defaultValue="you@example"
              />
            </td>
            <td>
              <TokenName>{STATES[2].how}</TokenName>
            </td>
            <td>{t(STATES[2].look)}</td>
          </tr>
          <tr>
            <td>-</td>
            <td>
              <TokenName>{STATES[0].how}</TokenName>
            </td>
            <td>{t(STATES[0].look)}</td>
          </tr>
        </DocTable>
      </DocSection>

      <DocSection title={{ ja: 'よい例とよくない例', en: 'Do and don’t' }}>
        <Examples>
          <Example
            kind="do"
            source={{
              label: 'GOV.UK Design System — Text input',
              href: 'https://design-system.service.gov.uk/components/text-input/',
            }}
            caption={{
              ja: 'ラベルは見える形で上に置き、例を placeholder に書きません。',
              en: 'Put a visible label above the input, and do not put examples in the placeholder.',
            }}
          >
            <Field className="w-64">
              <FieldLabel htmlFor="input-guide-email-do">
                {t({ ja: 'メールアドレス', en: 'Email' })}
              </FieldLabel>
              <Input id="input-guide-email-do" type="email" />
              <FieldDescription>
                {t({
                  ja: '領収書の送り先です。',
                  en: 'We send the receipt here.',
                })}
              </FieldDescription>
            </Field>
          </Example>
          <Example
            kind="dont"
            source={{
              label:
                'Nielsen Norman Group — Placeholders in Form Fields Are Harmful',
              href: 'https://www.nngroup.com/articles/form-design-placeholders/',
            }}
            caption={{
              ja: 'placeholder をラベルの代わりにすると、入力を始めたときに何の欄か分からなくなります。',
              en: 'A placeholder used as the label vanishes when typing starts, and the field loses its name.',
            }}
          >
            <div className="w-64">
              <Input
                type="email"
                aria-label={t({ ja: 'メールアドレス', en: 'Email' })}
                placeholder={t({ ja: 'メールアドレス', en: 'Email' })}
              />
            </div>
          </Example>
          <Example
            kind="do"
            source={{
              label: 'GOV.UK Design System — Error message',
              href: 'https://design-system.service.gov.uk/components/error-message/',
            }}
            caption={{
              ja: 'エラー文は、どう直せばよいかを書きます。',
              en: 'The error message says how to fix it.',
            }}
          >
            <Field data-invalid className="w-64">
              <FieldLabel htmlFor="input-guide-error-do">
                {t({ ja: 'メールアドレス', en: 'Email' })}
              </FieldLabel>
              <Input
                id="input-guide-error-do"
                type="email"
                aria-invalid
                defaultValue="you@example"
              />
              <FieldError>
                {t({
                  ja: 'メールアドレスの形で入力してください。',
                  en: 'Enter a valid email address.',
                })}
              </FieldError>
            </Field>
          </Example>
          <Example
            kind="dont"
            source={{
              label: 'GOV.UK Design System — Error message',
              href: 'https://design-system.service.gov.uk/components/error-message/',
            }}
            caption={{
              ja: '「不正な値です」では、何を直せばよいか分かりません。',
              en: '“Invalid value” does not say what to change.',
            }}
          >
            <Field data-invalid className="w-64">
              <FieldLabel htmlFor="input-guide-error-dont">
                {t({ ja: 'メールアドレス', en: 'Email' })}
              </FieldLabel>
              <Input
                id="input-guide-error-dont"
                type="email"
                aria-invalid
                defaultValue="you@example"
              />
              <FieldError>
                {t({ ja: '不正な値です。', en: 'Invalid value.' })}
              </FieldError>
            </Field>
          </Example>
          <Example
            kind="do"
            source={{
              label: 'GOV.UK Design System — Text input',
              href: 'https://design-system.service.gov.uk/components/text-input/',
            }}
            caption={{
              ja: '単位はラベルにも書き、InputGroup で入力欄の後ろにも添えます。',
              en: 'Put the unit in the label too, and add it after the box with InputGroup.',
            }}
          >
            <Field className="w-64">
              <FieldLabel htmlFor="input-guide-weight-do">
                {t({ ja: '重さ(kg)', en: 'Weight (kg)' })}
              </FieldLabel>
              <InputGroup>
                <InputGroupInput
                  id="input-guide-weight-do"
                  type="number"
                  defaultValue="12"
                />
                <InputGroupAddon align="inline-end">
                  <InputGroupText>kg</InputGroupText>
                </InputGroupAddon>
              </InputGroup>
            </Field>
          </Example>
          <Example
            kind="dont"
            source={{
              label: 'GOV.UK Design System — Text input',
              href: 'https://design-system.service.gov.uk/components/text-input/',
            }}
            caption={{
              ja: '単位をラベルにも入力欄にも書かないと、何の数を入れるのか分かりません。',
              en: 'With the unit missing from the label and the box, people cannot tell what number to enter.',
            }}
          >
            <Field className="w-64">
              <FieldLabel htmlFor="input-guide-weight-dont">
                {t({ ja: '重さ', en: 'Weight' })}
              </FieldLabel>
              <Input
                id="input-guide-weight-dont"
                type="number"
                defaultValue="12"
              />
            </Field>
          </Example>
        </Examples>
      </DocSection>

      <DocSection
        title={{ ja: 'InputGroup', en: 'InputGroup' }}
        lead={{
          ja: '入力欄の中にアイコン、単位、ボタンを置くときの部品です。components/ui/input-group にあります。',
          en: 'Parts for putting an icon, a unit or a button inside the box. They live in components/ui/input-group.',
        }}
      >
        <div className="grid gap-3 sm:grid-cols-2">
          <InputGroup>
            <InputGroupAddon>
              <Search />
            </InputGroupAddon>
            <InputGroupInput
              type="search"
              aria-label={t({ ja: 'ユーザーを検索', en: 'Search users' })}
              placeholder={t({ ja: '名前で検索', en: 'Search by name' })}
            />
          </InputGroup>
          <InputGroup>
            <InputGroupInput
              aria-label={t({ ja: '招待コード', en: 'Invite code' })}
              defaultValue="NB-2048"
              readOnly
            />
            <InputGroupAddon align="inline-end">
              <InputGroupButton>
                {t({ ja: 'コピー', en: 'Copy' })}
              </InputGroupButton>
            </InputGroupAddon>
          </InputGroup>
        </div>
        <DocTable
          head={[
            { ja: '部品', en: 'Part' },
            { ja: '役目', en: 'Role' },
          ]}
        >
          {GROUP_PARTS.map((part) => (
            <tr key={part.name}>
              <td>
                <TokenName>{part.name}</TokenName>
              </td>
              <td>{t(part.use)}</td>
            </tr>
          ))}
        </DocTable>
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
