import { Field, FieldDescription, FieldLabel } from '@/components/ui/field'
import { Textarea } from '@/components/ui/textarea'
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
    ja: 'コメント、説明、問い合わせの本文など、改行のある長い文を書いてもらうときに使います。',
    en: 'Use a textarea for longer text with line breaks: a comment, a description, the body of a request.',
  },
  {
    ja: '名前やメールアドレスのように 1 行で収まるものには Input を使います。',
    en: 'Use Input for content that fits on one line, such as a name or an email address.',
  },
]

const SIZING: Text[] = [
  {
    ja: 'field-sizing-content を指定しているので、この指定に対応するブラウザーでは、書いた量に合わせて高さが伸びます。',
    en: 'It sets field-sizing-content, so in browsers that support it the height grows with the content.',
  },
  {
    ja: 'いちばん低い高さは min-h-16 です。',
    en: 'The minimum height is min-h-16.',
  },
  {
    ja: 'resize-none を指定しているので、角をつまんで大きさを変えることはできません。',
    en: 'It sets resize-none, so the corner cannot be dragged to resize it.',
  },
  {
    ja: '伸びすぎては困る場所では、className に max-h-40 のような上限を足します。上限を超えた分は中でスクロールします。',
    en: 'Where it must not grow too tall, add a limit such as max-h-40 with className. Content past the limit scrolls inside.',
  },
]

const WORDING: Text[] = [
  {
    ja: 'ラベルは、書いてもらうものの名前を名詞で書きます(「コメント」「変更の理由」)。',
    en: 'Label it with a noun for what to write: “Comment”, “Reason for the change”.',
  },
  {
    ja: '字数の上限や、だれに見えるかは FieldDescription で下に書きます。',
    en: 'Put the length limit, and who will see the text, below it with FieldDescription.',
  },
  {
    ja: 'placeholder に長い注意書きを書きません。書き始めると消えるためです。',
    en: 'Do not put long instructions in the placeholder. It disappears once typing starts.',
  },
  {
    ja: 'エラー文は、どう直すかを書きます(「500 字以内で入力してください」)。',
    en: 'An error message says how to fix it: “Use 500 characters or fewer”.',
  },
]

const A11Y: Text[] = [
  {
    ja: '必ずラベルを付けます。FieldLabel の htmlFor と Textarea の id を同じにします。',
    en: 'Always give it a label. Match htmlFor on FieldLabel with id on Textarea.',
  },
  {
    ja: 'エラーのときは Textarea に aria-invalid を、Field に data-invalid を付け、FieldError で理由を字で出します。',
    en: 'On error set aria-invalid on Textarea and data-invalid on Field, and show the reason in text with FieldError.',
  },
  {
    ja: 'Textarea は受け取った属性をそのまま textarea 要素に渡します。字数を制限するときは maxLength を使えます。',
    en: 'Textarea passes its attributes straight to the textarea element. Use maxLength to limit the length.',
  },
]

const CODE = `import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from '@/components/ui/field'
import { Textarea } from '@/components/ui/textarea'

<Field data-invalid={invalid}>
  <FieldLabel htmlFor="comment">Comment</FieldLabel>
  <Textarea
    id="comment"
    maxLength={500}
    className="max-h-40"
    aria-invalid={invalid}
  />
  <FieldDescription>Up to 500 characters.</FieldDescription>
  {invalid && <FieldError>Write a comment before sending.</FieldError>}
</Field>`

export function TextareaGuide() {
  const t = useT()
  return (
    <DocPage
      title={{ ja: '複数行の入力欄', en: 'Textarea' }}
      lead={{
        ja: '改行のある長い文を書いてもらう部品です。',
        en: 'A control for longer text with line breaks.',
      }}
    >
      <DocSection title={{ ja: 'いつ使うか', en: 'When to use' }}>
        <Rules items={WHEN} />
      </DocSection>

      <DocSection
        title={{ ja: '状態', en: 'States' }}
        lead={{
          ja: 'Textarea に variant と size はありません。状態は属性で変わります。',
          en: 'Textarea has no variant or size. Attributes change its state.',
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
              <Textarea
                aria-label={t({ ja: 'ふつうの状態', en: 'Default state' })}
                placeholder={t({
                  ja: '例: 納期を 1 日早めたい',
                  en: 'Example: move the deadline up a day',
                })}
              />
            </td>
            <td>-</td>
            <td>{t({ ja: 'ふつうの状態です', en: 'The default state' })}</td>
          </tr>
          <tr>
            <td>
              <Textarea
                disabled
                aria-label={t({ ja: '使えない状態', en: 'Disabled state' })}
                defaultValue={t({ ja: '確認しました。', en: 'Confirmed.' })}
              />
            </td>
            <td>
              <TokenName>disabled</TokenName>
            </td>
            <td>{t({ ja: '薄くなります', en: 'Fades' })}</td>
          </tr>
          <tr>
            <td>
              <Textarea
                aria-invalid
                aria-label={t({ ja: 'エラーの状態', en: 'Invalid state' })}
              />
            </td>
            <td>
              <TokenName>aria-invalid</TokenName>
            </td>
            <td>
              {t({
                ja: '枠と輪が destructive の色になります',
                en: 'The border and ring take the destructive color',
              })}
            </td>
          </tr>
        </DocTable>
      </DocSection>

      <DocSection title={{ ja: '高さ', en: 'Height' }}>
        <Rules items={SIZING} />
      </DocSection>

      <DocSection title={{ ja: 'よい例とよくない例', en: 'Do and don’t' }}>
        <Examples>
          <Example
            kind="do"
            caption={{
              ja: '字数の上限は、入力欄の下に書いておきます。',
              en: 'State the length limit below the box.',
            }}
            source={{
              label: 'GOV.UK Design System — Character count',
              href: 'https://design-system.service.gov.uk/components/character-count/',
            }}
          >
            <Field className="w-64">
              <FieldLabel htmlFor="textarea-guide-comment-do">
                {t({ ja: 'コメント', en: 'Comment' })}
              </FieldLabel>
              <Textarea id="textarea-guide-comment-do" maxLength={500} />
              <FieldDescription>
                {t({ ja: '500 字まで書けます。', en: 'Up to 500 characters.' })}
              </FieldDescription>
            </Field>
          </Example>
          <Example
            kind="dont"
            caption={{
              ja: '注意書きを placeholder に書くと、書き始めたときに読めなくなります。',
              en: 'Instructions in the placeholder cannot be read once typing starts.',
            }}
            source={{
              label:
                'Nielsen Norman Group — Placeholders in Form Fields Are Harmful',
              href: 'https://www.nngroup.com/articles/form-design-placeholders/',
            }}
          >
            <Field className="w-64">
              <FieldLabel htmlFor="textarea-guide-comment-dont">
                {t({ ja: 'コメント', en: 'Comment' })}
              </FieldLabel>
              <Textarea
                id="textarea-guide-comment-dont"
                placeholder={t({
                  ja: '500 字まで。相手にも見えます。',
                  en: 'Up to 500 characters. The other person sees this.',
                })}
              />
            </Field>
          </Example>
          <Example
            kind="do"
            caption={{
              ja: '長い文には Textarea を使います。',
              en: 'Use Textarea for long text.',
            }}
            source={{
              label: 'GOV.UK Design System — Textarea',
              href: 'https://design-system.service.gov.uk/components/textarea/',
            }}
          >
            <Field className="w-64">
              <FieldLabel htmlFor="textarea-guide-reason-do">
                {t({ ja: '変更の理由', en: 'Reason for the change' })}
              </FieldLabel>
              <Textarea
                id="textarea-guide-reason-do"
                defaultValue={t({
                  ja: '担当が替わったため、連絡先を新しい担当のものに変えます。',
                  en: 'The owner changed, so the contact moves to the new owner.',
                })}
              />
            </Field>
          </Example>
          <Example
            kind="dont"
            caption={{
              ja: '1 行で済む内容に Textarea を使うと、長い文を求められているように見えます。',
              en: 'A textarea for one-line content looks like a request for a long answer.',
            }}
            source={{
              label: 'GOV.UK Design System — Textarea',
              href: 'https://design-system.service.gov.uk/components/textarea/',
            }}
          >
            <Field className="w-64">
              <FieldLabel htmlFor="textarea-guide-name-dont">
                {t({ ja: '表示名', en: 'Display name' })}
              </FieldLabel>
              <Textarea id="textarea-guide-name-dont" />
            </Field>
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
