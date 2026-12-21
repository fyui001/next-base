import { ErrorSummary } from '@/components/ui/error-summary'
import { Field, FieldError, FieldLabel } from '@/components/ui/field'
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

const GOV_UK = {
  label: 'GOV.UK Design System — Error summary',
  href: 'https://design-system.service.gov.uk/components/error-summary/',
}

const MISSING: Text = {
  ja: 'メールアドレスを入力してください',
  en: 'Enter an email address',
}

const WHEN: Text[] = [
  {
    ja: 'フォームを送信して誤りが見つかったときに、フォームの上に出します。誤りが 1 つだけでも出します。',
    en: 'Show it above the form when a submitted form has errors. Show it even when there is only one error.',
  },
  {
    ja: '欄ごとの誤りは、ErrorSummary とは別に、その欄の下の FieldError にも書きます。',
    en: 'Also write each error under its field with FieldError. The summary does not replace it.',
  },
  {
    ja: '送信と関係のない知らせや、ページ全体の失敗には使いません。Alert を使います。',
    en: 'Do not use it for messages unrelated to a submission, or for a failure of the whole page. Use Alert.',
  },
]

const PROPS: { name: string; use: Text }[] = [
  {
    name: 'errors',
    use: {
      ja: '{ fieldId, message } の並び。フォームの欄と同じ順に並べます。空なら何も出しません',
      en: 'A list of { fieldId, message }, in the same order as the fields. Nothing is shown when it is empty',
    },
  },
  {
    name: 'title',
    use: {
      ja: '見出し。既定は There is a problem。画面の言葉で渡します',
      en: 'The heading. The default is “There is a problem”. Pass the screen’s language',
    },
  },
  {
    name: 'autoFocus',
    use: {
      ja: '出たときにフォーカスを移すか。既定は true。送信のたびに移すには、key に送信の回数を渡します',
      en: 'Whether focus moves to it when it appears. Default true. To move focus on every submission, pass the submit count as key',
    },
  },
]

const BEHAVIOR: Text[] = [
  {
    ja: '出たときに、フォーカスが ErrorSummary に移ります。読み上げは見出しと誤りの一覧を読みます。',
    en: 'When it appears, focus moves to it, and screen readers read the heading and the list of errors.',
  },
  {
    ja: '一覧の各行は、その欄へのリンクです。押すと欄のラベルが見える位置まで動かし、欄にフォーカスを移します。',
    en: 'Each line links to its field. Following it scrolls the field’s label into view and moves focus to the field.',
  },
  {
    ja: '欄を直して条件を満たすと、その行は一覧から消えます。全部直すと ErrorSummary も消えます。',
    en: 'When a field is fixed, its line leaves the list. When every field is fixed, the summary goes away.',
  },
]

const WORDING: Text[] = [
  {
    ja: '見出しは「問題があります」(英語は There is a problem)にします。',
    en: 'Use the heading “There is a problem”.',
  },
  {
    ja: '一覧の文は、欄の下のエラー文と同じ文にします。',
    en: 'Use the same text as the error message under the field.',
  },
]

const A11Y: Text[] = [
  {
    ja: '見出しは h2 です。ページの h1 の下に置きます。',
    en: 'The heading is an h2. Place the summary under the page’s h1.',
  },
  {
    ja: '欄の入力欄には aria-invalid を付け、誤りがあるあいだだけ aria-describedby で FieldError の id を指します。',
    en: 'Give the control aria-invalid, and point aria-describedby at the FieldError’s id only while the error is shown.',
  },
]

const CODE = `import { ErrorSummary } from '@/components/ui/error-summary'

const { errors, submitCount } = form.formState

<form noValidate onSubmit={form.handleSubmit(save)}>
  <ErrorSummary
    key={submitCount}
    errors={FIELDS.flatMap((name) =>
      errors[name]?.message
        ? [{ fieldId: FIELD_IDS[name], message: errors[name].message }]
        : [],
    )}
  />
  …
</form>`

export function ErrorSummaryGuide() {
  const t = useT()
  return (
    <DocPage
      title={{ ja: 'エラーのまとめ', en: 'Error summary' }}
      lead={{
        ja: 'フォームを送信して見つかった誤りを、フォームの上にまとめて出す枠です。next-base が Alert の上に書いています。',
        en: 'A box above a form that lists the errors found when it was submitted. next-base writes it on top of Alert.',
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

      <DocSection title={{ ja: '動き', en: 'Behavior' }}>
        <Rules items={BEHAVIOR} />
      </DocSection>

      <DocSection title={{ ja: 'よい例とよくない例', en: 'Do and don’t' }}>
        <Examples>
          <Example
            kind="do"
            source={GOV_UK}
            caption={{
              ja: '誤りが 1 つでも、まとめを出します。',
              en: 'Show the summary even when there is only one error.',
            }}
          >
            <div className="flex w-full flex-col gap-4">
              <ErrorSummary
                autoFocus={false}
                title={t({ ja: '問題があります', en: 'There is a problem' })}
                errors={[{ fieldId: 'guide-es-email', message: t(MISSING) }]}
              />
              <Field data-invalid>
                <FieldLabel htmlFor="guide-es-email">
                  {t({ ja: 'メールアドレス', en: 'Email' })}
                </FieldLabel>
                <Input
                  id="guide-es-email"
                  type="email"
                  aria-invalid
                  aria-describedby="guide-es-email-error"
                />
                <FieldError id="guide-es-email-error">{t(MISSING)}</FieldError>
              </Field>
            </div>
          </Example>
          <Example
            kind="dont"
            source={GOV_UK}
            caption={{
              ja: '一覧の行を欄へのリンクにしないと、どの欄を直すのか探すことになります。',
              en: 'Without links to the fields, people have to search for the field to fix.',
            }}
          >
            <div className="w-full rounded-2xl border bg-card px-4 py-3 text-sm text-destructive">
              <p className="font-medium">
                {t({ ja: '問題があります', en: 'There is a problem' })}
              </p>
              <p>{t(MISSING)}</p>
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
