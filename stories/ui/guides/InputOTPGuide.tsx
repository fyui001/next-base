import { REGEXP_ONLY_DIGITS } from 'input-otp'
import { Field, FieldDescription, FieldLabel } from '@/components/ui/field'
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot,
} from '@/components/ui/input-otp'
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
    ja: 'SMS やメール、認証アプリで届いた、決まった桁数の確認コードを入れてもらうときに使います。',
    en: 'Use it to enter a verification code of fixed length sent by SMS, email or an authenticator app.',
  },
  {
    ja: '桁数が決まっていない値(パスワード、クーポンの文字列)には Input を使います。',
    en: 'Use Input for values without a fixed length, such as a password or a coupon string.',
  },
  {
    ja: '見た目は 1 桁ずつの枠ですが、中身は 1 つの input です。貼り付けやブラウザの自動入力でコード全体が一度に入ります。',
    en: 'It looks like one box per character, but it is a single input underneath. Pasting or the browser’s autofill puts in the whole code at once.',
  },
]

const PARTS: { name: string; use: Text }[] = [
  {
    name: 'InputOTP',
    use: {
      ja: '入力欄。maxLength に桁数、value と onChange に値を渡します。pattern に REGEXP_ONLY_DIGITS を渡すと数字だけを受けます。autocomplete="one-time-code" と inputmode="numeric" が初めから付いています',
      en: 'The input. Pass the length in maxLength and the value in value and onChange. pattern={REGEXP_ONLY_DIGITS} accepts digits only. autocomplete="one-time-code" and inputmode="numeric" are set by default',
    },
  },
  {
    name: 'InputOTPGroup',
    use: {
      ja: 'つながって見える枠のまとまり',
      en: 'A run of boxes drawn as one piece',
    },
  },
  {
    name: 'InputOTPSlot',
    use: {
      ja: '1 桁の枠。index に 0 からの位置を渡します',
      en: 'One box. Pass its position from 0 in index',
    },
  },
  {
    name: 'InputOTPSeparator',
    use: {
      ja: 'まとまりのあいだの区切り。6 桁を 3 桁ずつに分けると読みやすくなります',
      en: 'A divider between groups. Splitting six characters into two groups of three makes them easier to read',
    },
  },
]

const STATES: { name: string; look: Text }[] = [
  {
    name: 'data-active',
    look: {
      ja: '次に入る枠に輪が出ます',
      en: 'The box that takes the next character gets a ring',
    },
  },
  {
    name: 'aria-invalid',
    look: {
      ja: '各 InputOTPSlot に付けると、枠の縁が destructive の色になります',
      en: 'Set on each InputOTPSlot, it turns the border of the boxes to the destructive color',
    },
  },
  {
    name: 'disabled',
    look: {
      ja: '全体が薄くなり、入れられません',
      en: 'The whole control fades and cannot be typed in',
    },
  },
]

const WORDING: Text[] = [
  {
    ja: 'ラベルは「確認コード」のように、何を入れるかを書きます。',
    en: 'Label it with what goes in, such as “Verification code”.',
  },
  {
    ja: 'どこに届いたか、何桁かを、入力欄の上の説明に書きます(「携帯電話に届いた 6 桁のコードを入れてください」)。下に書くと、自動入力の候補や画面のキーボードに隠れます。',
    en: 'Say where the code was sent and how long it is in the description above the input (“Enter the 6-digit code sent to your phone.”). Below it, autofill suggestions and the on-screen keyboard can cover it.',
  },
  {
    ja: '間違っていたときは、何が違うかと次にすることを書きます(「コードが違います。もう一度送るには…」)。',
    en: 'When the code is wrong, say so and what to do next (“The code is not correct. To get a new one…”).',
  },
]

const A11Y: Text[] = [
  {
    ja: 'FieldLabel の htmlFor と InputOTP の id を合わせて、ラベルを読み上げの名前にします。説明は aria-describedby でつなぎます。',
    en: 'Match htmlFor on FieldLabel with id on InputOTP so the label becomes the spoken name. Connect the description with aria-describedby.',
  },
  {
    ja: '1 つの input なので、Tab で 1 回止まり、打った字は前から順に入ります。Backspace で最後の字を消します。全部の枠が埋まったあとに打つと、最後の字が置き換わります。',
    en: 'Being one input, it takes one Tab stop and the characters fill in from the start. Backspace removes the last one. Typing when every box is full replaces the last character.',
  },
  {
    ja: 'コード全体を貼り付けると、全部の枠が一度に埋まります。pattern に合わない字は入りません。',
    en: 'Pasting the whole code fills every box at once. Characters that do not match pattern are dropped.',
  },
  {
    ja: '入れ終わったら自動で送らず、送信のボタンを置きます。入れ直す余地を残します。',
    en: 'Do not submit on the last character. Provide a submit button so people can fix a mistake.',
  },
]

const CODE = `import { REGEXP_ONLY_DIGITS } from 'input-otp'
import { Field, FieldDescription, FieldLabel } from '@/components/ui/field'
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot,
} from '@/components/ui/input-otp'

<Field>
  <FieldLabel htmlFor="otp">Verification code</FieldLabel>
  <FieldDescription id="otp-hint">
    Enter the 6-digit code sent to your phone.
  </FieldDescription>
  <InputOTP
    id="otp"
    name="otp"
    maxLength={6}
    pattern={REGEXP_ONLY_DIGITS}
    aria-describedby="otp-hint"
    value={code}
    onChange={setCode}
  >
    <InputOTPGroup>
      <InputOTPSlot index={0} />
      <InputOTPSlot index={1} />
      <InputOTPSlot index={2} />
    </InputOTPGroup>
    <InputOTPSeparator />
    <InputOTPGroup>
      <InputOTPSlot index={3} />
      <InputOTPSlot index={4} />
      <InputOTPSlot index={5} />
    </InputOTPGroup>
  </InputOTP>
</Field>`

function Code6({
  id,
  label,
  hint,
  split,
}: {
  id: string
  label: string
  hint?: string
  split: boolean
}) {
  const slots = (from: number, to: number) =>
    Array.from({ length: to - from }, (_, index) => (
      <InputOTPSlot key={from + index} index={from + index} />
    ))
  return (
    <Field className="w-fit">
      <FieldLabel htmlFor={id}>{label}</FieldLabel>
      {hint && <FieldDescription id={`${id}-hint`}>{hint}</FieldDescription>}
      <InputOTP
        id={id}
        maxLength={6}
        pattern={REGEXP_ONLY_DIGITS}
        aria-describedby={hint ? `${id}-hint` : undefined}
      >
        {split ? (
          <>
            <InputOTPGroup>{slots(0, 3)}</InputOTPGroup>
            <InputOTPSeparator />
            <InputOTPGroup>{slots(3, 6)}</InputOTPGroup>
          </>
        ) : (
          <InputOTPGroup>{slots(0, 6)}</InputOTPGroup>
        )}
      </InputOTP>
    </Field>
  )
}

export function InputOTPGuide() {
  const t = useT()
  const label = t({ ja: '確認コード', en: 'Verification code' })
  return (
    <DocPage
      title={{ ja: 'ワンタイムコード入力', en: 'Input OTP' }}
      lead={{
        ja: '決まった桁数の確認コードを、1 桁ずつの枠に見せて入れてもらう入力欄です。動きは input-otp です。',
        en: 'An input for a verification code of fixed length, drawn as one box per character. The behavior is input-otp.',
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

      <DocSection title={{ ja: '状態', en: 'States' }}>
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
              ja: 'ラベルと、どこに届いたかの説明を上に置き、3 桁ずつに分けます。',
              en: 'Put the label and where the code was sent above it, and split it into groups of three.',
            }}
          >
            <Code6
              id="guide-otp-do"
              label={label}
              hint={t({
                ja: '携帯電話に届いた 6 桁のコード',
                en: 'The 6-digit code sent to your phone',
              })}
              split
            />
          </Example>
          <Example
            kind="dont"
            caption={{
              ja: '説明が無いと、どこに届いたコードかが分かりません。6 桁が続くと読み違えます。',
              en: 'Without a description nobody knows where the code came from, and six boxes in a row are easy to misread.',
            }}
          >
            <Code6 id="guide-otp-dont" label={label} split={false} />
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
