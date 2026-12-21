import { ExampleForm } from '@/components/forms/ExampleForm'
import { Field, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import {
  Code,
  DocPage,
  DocSection,
  Example,
  Examples,
  SourcedRules,
  useT,
  type SourcedRule,
} from '../docs/DocKit'

const GOV_UK_VALIDATION = {
  label: 'GOV.UK Design System — Validation',
  href: 'https://design-system.service.gov.uk/patterns/validation/',
}
const GOV_UK_SUMMARY = {
  label: 'GOV.UK Design System — Error summary',
  href: 'https://design-system.service.gov.uk/components/error-summary/',
}
const GOV_UK_QUESTIONS = {
  label: 'GOV.UK Design System — Question pages',
  href: 'https://design-system.service.gov.uk/patterns/question-pages/',
}
const CARBON_FORMS = {
  label: 'Carbon Design System — Forms',
  href: 'https://carbondesignsystem.com/patterns/forms-pattern/',
}
const NNG_ERRORS = {
  label: 'Nielsen Norman Group — Error-message guidelines',
  href: 'https://www.nngroup.com/articles/error-message-guidelines/',
}

const TIMING: SourcedRule[] = [
  {
    text: {
      ja: '送信を押したときに初めて検査します。打っている途中や、欄を離れたときには検査しません。',
      en: 'Check the answers when the form is submitted. Do not check while people type or when they leave a field.',
    },
    source: GOV_UK_VALIDATION,
  },
  {
    text: {
      ja: '送信のあとは、欄を直して条件を満たした時点で、その欄のエラーを消します。',
      en: 'After a submission, remove a field’s error as soon as the field meets the rule.',
    },
    source: CARBON_FORMS,
  },
  {
    text: {
      ja: 'ブラウザの検査は切ります(form に noValidate)。入力欄に required 属性を付けません。',
      en: 'Turn off browser validation (noValidate on the form). Do not add the required attribute to fields.',
    },
    source: GOV_UK_VALIDATION,
  },
]

const ERRORS: SourcedRule[] = [
  {
    text: {
      ja: '誤りがあれば、フォームの上に ErrorSummary を出し、フォーカスをそこへ移します。誤りが 1 つでも出します。',
      en: 'When there are errors, show an ErrorSummary above the form and move focus to it, even for a single error.',
    },
    source: GOV_UK_SUMMARY,
  },
  {
    text: {
      ja: '欄の下にも、その欄のエラー文を FieldError で出します。',
      en: 'Also show each error under its field with FieldError.',
    },
    source: NNG_ERRORS,
  },
  {
    text: {
      ja: 'サーバーが返した誤り(使われているメールアドレスなど)も、同じまとめと欄の下に出します。',
      en: 'Show errors returned by the server, such as an email address already in use, in the same summary and under the field.',
    },
    source: CARBON_FORMS,
  },
  {
    text: {
      ja: '送信に失敗しても、入力した値を消しません。',
      en: 'Keep what people typed when a submission fails.',
    },
    source: NNG_ERRORS,
  },
]

const FIELDS: SourcedRule[] = [
  {
    text: {
      ja: '任意の欄のラベルに「(任意)」を付けます。必須の欄に * を付けません。',
      en: 'Add “(optional)” to the labels of optional fields. Do not mark required fields with an asterisk.',
    },
    source: GOV_UK_QUESTIONS,
  },
]

const BUTTONS: SourcedRule[] = [
  {
    text: {
      ja: 'ボタンはフォームの下に置き、主の操作を左端に置きます。',
      en: 'Put the buttons below the form, with the main action on the left.',
    },
    source: CARBON_FORMS,
  },
  {
    text: {
      ja: '送信のあいだは主のボタンを押せなくして読み込み中の印を出し、二度押しを防ぎます。',
      en: 'While the form is being sent, disable the main button and show that it is working, so it cannot be sent twice.',
    },
    source: CARBON_FORMS,
  },
]

const TAKEN = 'avery.adams@example.com'

async function saveInStorybook(values: { email: string }) {
  await new Promise((resolve) => setTimeout(resolve, 600))
  return values.email === TAKEN
    ? {
        ok: false as const,
        errors: {
          email: 'That email address is already in use. Enter a different one',
        },
      }
    : { ok: true as const }
}

const CODE = `components/forms/ExampleForm.tsx   the form: ErrorSummary, FieldError, the busy button
lib/profile.ts                       the zod schema, shared by the form and the server
app/(app)/settings/actions.ts        the server action: checks again and returns errors

<ExampleForm onSave={saveProfile} />`

export function FormsGuide() {
  const t = useT()
  return (
    <DocPage
      title={{ ja: 'フォーム', en: 'Forms' }}
      lead={{
        ja: '入力を受け取って保存する画面の組み方です。いつ検査し、誤りをどこにどう出すかを決めています。',
        en: 'How to build a screen that takes input and saves it: when to check the answers, and where and how to show errors.',
      }}
    >
      <DocSection title={{ ja: 'いつ検査するか', en: 'When to check' }}>
        <SourcedRules items={TIMING} />
      </DocSection>

      <DocSection title={{ ja: '誤りの出し方', en: 'Showing errors' }}>
        <SourcedRules items={ERRORS} />
      </DocSection>

      <DocSection
        title={{ ja: '必須と任意', en: 'Required and optional fields' }}
      >
        <SourcedRules items={FIELDS} />
      </DocSection>

      <DocSection title={{ ja: 'ボタン', en: 'Buttons' }}>
        <SourcedRules items={BUTTONS} />
      </DocSection>

      <DocSection
        title={{ ja: '見本', en: 'Example' }}
        lead={{
          ja: `何も入れずに保存すると、まとめと欄のエラーが出ます。メールアドレスに ${TAKEN} を入れると、サーバーが返した誤りの出方を見られます。`,
          en: `Save it empty to see the summary and the field errors. Enter ${TAKEN} as the email to see an error returned by the server.`,
        }}
      >
        <div className="rounded-xl border p-6">
          <ExampleForm onSave={saveInStorybook} />
        </div>
      </DocSection>

      <DocSection title={{ ja: 'よい例とよくない例', en: 'Do and don’t' }}>
        <Examples>
          <Example
            kind="do"
            source={GOV_UK_QUESTIONS}
            caption={{
              ja: '任意の欄にだけ「(任意)」を付けます。',
              en: 'Mark only the optional fields, with “(optional)”.',
            }}
          >
            <Field className="w-full">
              <FieldLabel htmlFor="guide-forms-bio">
                {t({ ja: '自己紹介', en: 'Bio' })}
                <span className="font-normal text-muted-foreground">
                  {t({ ja: '(任意)', en: '(optional)' })}
                </span>
              </FieldLabel>
              <Input id="guide-forms-bio" />
            </Field>
          </Example>
          <Example
            kind="dont"
            source={GOV_UK_QUESTIONS}
            caption={{
              ja: '必須の欄に * を付けて、任意の欄を見分けさせる形にしません。',
              en: 'Do not mark required fields with an asterisk and leave people to work out which are optional.',
            }}
          >
            <Field className="w-full">
              <FieldLabel htmlFor="guide-forms-name">
                {t({ ja: '表示名 *', en: 'Display name *' })}
              </FieldLabel>
              <Input id="guide-forms-name" />
            </Field>
          </Example>
        </Examples>
      </DocSection>

      <DocSection title={{ ja: 'コード', en: 'Code' }}>
        <Code>{CODE}</Code>
      </DocSection>
    </DocPage>
  )
}
