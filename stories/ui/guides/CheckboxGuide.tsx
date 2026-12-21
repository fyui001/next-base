import { Checkbox } from '@/components/ui/checkbox'
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from '@/components/ui/field'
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
    ja: 'いくつかの中から、好きな数だけ選んでもらうときに使います。0 個でも全部でも選べます。',
    en: 'Use checkboxes to pick any number of options from a list, from none to all.',
  },
  {
    ja: '規約への同意のように、1 つの項目に「はい」と答えてもらうときにも使います。',
    en: 'Also use one checkbox for a single yes, such as agreeing to the terms.',
  },
  {
    ja: '1 つだけを選ぶものには RadioGroup を使います。',
    en: 'Use RadioGroup when exactly one option is chosen.',
  },
  {
    ja: '切り替えた瞬間に設定が変わるものには Switch を使います。Checkbox は、保存や送信のボタンを押したときに反映されるフォームの中で使います。',
    en: 'Use Switch for a setting that changes the moment it is flipped. Use Checkbox inside a form that takes effect when a save or submit button is pressed.',
  },
]

const WORDING: Text[] = [
  {
    ja: 'ラベルは、チェックを入れたときに起きることを肯定の形で書きます。「お知らせをメールで受け取る」のように書き、「受け取らない」のような否定の形にはしません。',
    en: 'Write the label as the positive thing that a tick means: “Email me updates”, not “Do not email me”.',
  },
  {
    ja: 'ラベルは 1 行に収めます。補足は FieldDescription でラベルの下に書きます。',
    en: 'Keep the label to one line. Put extra detail below it with FieldDescription.',
  },
  {
    ja: 'いくつか並べるときは、FieldSet と FieldLegend で、何について選ぶのかを見出しにします。',
    en: 'For a list of checkboxes, use FieldSet and FieldLegend to say what the choices are about.',
  },
]

const A11Y: Text[] = [
  {
    ja: '必ずラベルを付けます。Checkbox の id と FieldLabel の htmlFor を同じにすると、ラベルを押しても切り替わります。',
    en: 'Always give it a label. Match id on Checkbox with htmlFor on FieldLabel so that pressing the label also toggles it.',
  },
  {
    ja: 'Tab で移り、Space で切り替えます。Enter では切り替わりません。フォームの中では、Enter はフォームの送信になります。',
    en: 'Reach it with Tab and toggle it with Space. Enter does not toggle it; inside a form, Enter submits the form.',
  },
  {
    ja: '画面に出るのは role="checkbox" の span で、その隣に見えない input が置かれます。name を付けると、フォームの送信にこの input の値が入ります。',
    en: 'What shows is a span with role="checkbox", with a hidden input beside it. With name, the form submits the value of that input.',
  },
  {
    ja: 'disabled のときはキーボードで選べません。なぜ選べないのかを近くに書きます。',
    en: 'A disabled checkbox cannot take focus. Explain nearby why it is unavailable.',
  },
  {
    ja: '四角は size-4 ですが、押せる範囲はその外側まで広げてあります。',
    en: 'The box is size-4, but the area that responds to a press extends beyond it.',
  },
]

const CODE = `import { Checkbox } from '@/components/ui/checkbox'
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldLabel,
} from '@/components/ui/field'

<Field orientation="horizontal">
  <Checkbox
    id="updates"
    name="updates"
    checked={updates}
    onCheckedChange={setUpdates}
  />
  <FieldContent>
    <FieldLabel htmlFor="updates">Email me updates</FieldLabel>
    <FieldDescription>About once a month.</FieldDescription>
  </FieldContent>
</Field>`

export function CheckboxGuide() {
  const t = useT()
  return (
    <DocPage
      title={{ ja: 'チェックボックス', en: 'Checkbox' }}
      lead={{
        ja: '項目ごとに、選ぶ・選ばないを決める部品です。',
        en: 'A control that turns each option on or off.',
      }}
    >
      <DocSection title={{ ja: 'いつ使うか', en: 'When to use' }}>
        <Rules items={WHEN} />
      </DocSection>

      <DocSection
        title={{ ja: '状態', en: 'States' }}
        lead={{
          ja: 'Checkbox に variant と size はありません。状態は props と属性で変わります。',
          en: 'Checkbox has no variant or size. Props and attributes change its state.',
        }}
      >
        <DocTable
          head={[
            { ja: '見本', en: 'Sample' },
            { ja: '指定', en: 'Set with' },
            { ja: '見た目', en: 'Look' },
          ]}
        >
          <tr>
            <td>
              <Checkbox
                aria-label={t({ ja: '選んでいない状態', en: 'Unchecked' })}
              />
            </td>
            <td>-</td>
            <td>
              {t({
                ja: '選んでいない状態です。data-unchecked が付きます',
                en: 'Unchecked. Carries data-unchecked',
              })}
            </td>
          </tr>
          <tr>
            <td>
              <Checkbox
                defaultChecked
                aria-label={t({ ja: '選んだ状態', en: 'Checked' })}
              />
            </td>
            <td>
              <TokenName>checked / defaultChecked</TokenName>
            </td>
            <td>
              {t({
                ja: 'primary の色で塗られ、チェックの印が出ます。data-checked が付きます',
                en: 'Filled with the primary color and shows a tick. Carries data-checked',
              })}
            </td>
          </tr>
          <tr>
            <td>
              <Checkbox
                disabled
                aria-label={t({ ja: '使えない状態', en: 'Disabled' })}
              />
            </td>
            <td>
              <TokenName>disabled</TokenName>
            </td>
            <td>
              {t({
                ja: '押しても切り替わりません。data-disabled が付きます',
                en: 'Does not toggle when pressed. Carries data-disabled',
              })}
            </td>
          </tr>
          <tr>
            <td>
              <Checkbox
                aria-invalid
                aria-label={t({ ja: 'エラーの状態', en: 'Invalid' })}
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

      <DocSection title={{ ja: 'よい例とよくない例', en: 'Do and don’t' }}>
        <Examples>
          <Example
            kind="do"
            source={{
              label: 'Nielsen Norman Group — Checkboxes vs. Radio Buttons',
              href: 'https://www.nngroup.com/articles/checkboxes-vs-radio-buttons/',
            }}
            caption={{
              ja: 'ラベルは、チェックを入れると起きることを肯定の形で書きます。',
              en: 'The label states, positively, what a tick means.',
            }}
          >
            <div className="w-64">
              <Field orientation="horizontal">
                <Checkbox id="checkbox-guide-updates-do" defaultChecked />
                <FieldLabel htmlFor="checkbox-guide-updates-do">
                  {t({
                    ja: 'お知らせをメールで受け取る',
                    en: 'Email me updates',
                  })}
                </FieldLabel>
              </Field>
            </div>
          </Example>
          <Example
            kind="dont"
            source={{
              label: 'Nielsen Norman Group — Checkboxes vs. Radio Buttons',
              href: 'https://www.nngroup.com/articles/checkboxes-vs-radio-buttons/',
            }}
            caption={{
              ja: '否定の形のラベルは、チェックを入れるとどうなるのかを読み違えます。',
              en: 'A negative label makes people misread what a tick does.',
            }}
          >
            <div className="w-64">
              <Field orientation="horizontal">
                <Checkbox id="checkbox-guide-updates-dont" defaultChecked />
                <FieldLabel htmlFor="checkbox-guide-updates-dont">
                  {t({
                    ja: 'お知らせをメールで受け取らない',
                    en: 'Do not email me updates',
                  })}
                </FieldLabel>
              </Field>
            </div>
          </Example>
          <Example
            kind="do"
            source={{
              label: 'GOV.UK Design System — Checkboxes',
              href: 'https://design-system.service.gov.uk/components/checkboxes/',
            }}
            caption={{
              ja: 'いくつか並べるときは、何について選ぶのかを見出しにします。',
              en: 'A list of checkboxes gets a heading that says what they are about.',
            }}
          >
            <FieldSet className="w-64">
              <FieldLegend variant="label">
                {t({ ja: '通知する出来事', en: 'Notify me about' })}
              </FieldLegend>
              <FieldGroup data-slot="checkbox-group">
                <Field orientation="horizontal">
                  <Checkbox id="checkbox-guide-comment-do" defaultChecked />
                  <FieldLabel htmlFor="checkbox-guide-comment-do">
                    {t({ ja: 'コメント', en: 'Comments' })}
                  </FieldLabel>
                </Field>
                <Field orientation="horizontal">
                  <Checkbox id="checkbox-guide-mention-do" defaultChecked />
                  <FieldLabel htmlFor="checkbox-guide-mention-do">
                    {t({ ja: '自分あての連絡', en: 'Mentions' })}
                  </FieldLabel>
                </Field>
                <Field orientation="horizontal">
                  <Checkbox id="checkbox-guide-invite-do" />
                  <FieldLabel htmlFor="checkbox-guide-invite-do">
                    {t({ ja: '招待', en: 'Invitations' })}
                  </FieldLabel>
                </Field>
              </FieldGroup>
            </FieldSet>
          </Example>
          <Example
            kind="dont"
            source={{
              label: 'GOV.UK Design System — Checkboxes',
              href: 'https://design-system.service.gov.uk/components/checkboxes/',
            }}
            caption={{
              ja: '1 つしか選べないものを Checkbox で並べません。RadioGroup を使います。',
              en: 'Do not list options that allow only one choice as checkboxes. Use RadioGroup.',
            }}
          >
            <FieldSet className="w-64">
              <FieldLegend variant="label">
                {t({ ja: '表示の密度', en: 'Density' })}
              </FieldLegend>
              <FieldGroup data-slot="checkbox-group">
                <Field orientation="horizontal">
                  <Checkbox id="checkbox-guide-wide-dont" defaultChecked />
                  <FieldLabel htmlFor="checkbox-guide-wide-dont">
                    {t({ ja: 'ゆったり', en: 'Comfortable' })}
                  </FieldLabel>
                </Field>
                <Field orientation="horizontal">
                  <Checkbox id="checkbox-guide-dense-dont" />
                  <FieldLabel htmlFor="checkbox-guide-dense-dont">
                    {t({ ja: '詰める', en: 'Compact' })}
                  </FieldLabel>
                </Field>
              </FieldGroup>
            </FieldSet>
          </Example>
          <Example
            kind="do"
            source={{
              label: 'shadcn/ui — Field',
              href: 'https://ui.shadcn.com/docs/components/field',
            }}
            caption={{
              ja: '補足は FieldContent の中で、ラベルの下に FieldDescription で書きます。',
              en: 'Extra detail goes below the label, as FieldDescription inside FieldContent.',
            }}
          >
            <div className="w-64">
              <Field orientation="horizontal">
                <Checkbox id="checkbox-guide-terms-do" />
                <FieldContent>
                  <FieldLabel htmlFor="checkbox-guide-terms-do">
                    {t({
                      ja: '利用規約に同意する',
                      en: 'I agree to the terms',
                    })}
                  </FieldLabel>
                  <FieldDescription>
                    {t({
                      ja: '同意すると登録に進めます。',
                      en: 'Agreeing lets you continue to sign up.',
                    })}
                  </FieldDescription>
                </FieldContent>
              </Field>
            </div>
          </Example>
          <Example
            kind="dont"
            source={{
              label: 'WCAG 2.2 — Understanding 3.3.2 Labels or Instructions',
              href: 'https://www.w3.org/WAI/WCAG22/Understanding/labels-or-instructions.html',
            }}
            caption={{
              ja: '見えるラベルのない Checkbox は、何を選ぶのかが分かりません。',
              en: 'A checkbox with no visible label does not say what it selects.',
            }}
          >
            <Checkbox
              aria-label={t({
                ja: '利用規約に同意する',
                en: 'I agree to the terms',
              })}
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
