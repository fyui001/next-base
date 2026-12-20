import {
  Field,
  FieldContent,
  FieldDescription,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from '@/components/ui/field'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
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
    ja: 'いくつかの中から 1 つだけを選んでもらうときに使います。選択肢が全部見えるので、見比べて選べます。',
    en: 'Use a radio group to pick exactly one option. Every option is visible, so people can compare them.',
  },
  {
    ja: '選択肢が多くて場所を取るときは Select を使います。目安は 6 つ以上です。',
    en: 'Use Select when the options are many and take too much room, roughly six or more.',
  },
  {
    ja: 'いくつでも選べるものには Checkbox を使います。',
    en: 'Use Checkbox when any number of options can be chosen.',
  },
  {
    ja: 'オンとオフの 2 つだけなら Switch か Checkbox を使います。',
    en: 'For just on and off, use Switch or Checkbox.',
  },
]

const PARTS: { name: string; use: Text }[] = [
  {
    name: 'RadioGroup',
    use: {
      ja: '全体です。value / defaultValue、onValueChange、name、disabled、readOnly、required を受け取ります。選択肢は縦に gap-3 で並びます',
      en: 'The root. Takes value / defaultValue, onValueChange, name, disabled, readOnly and required. Options stack vertically with gap-3',
    },
  },
  {
    name: 'RadioGroupItem',
    use: {
      ja: '選択肢 1 つの丸です。value が要ります。disabled を付けると、その 1 つだけ選べなくなります',
      en: 'The circle for one option. Needs value. disabled makes only that option unselectable',
    },
  },
]

const WORDING: Text[] = [
  {
    ja: 'グループには、何を選ぶのかを見出しで付けます(「表示の密度」「支払い方法」)。',
    en: 'Give the group a heading that says what is chosen: “Density”, “Payment method”.',
  },
  {
    ja: '選択肢は短い名詞にそろえます。違いが名前だけで伝わらないときは、FieldDescription で 1 行の説明を足します。',
    en: 'Keep options as short nouns. When the names alone do not show the difference, add one line with FieldDescription.',
  },
  {
    ja: 'いちばんよく選ばれるものを最初に置き、defaultValue で選んだ状態にしておきます。',
    en: 'Put the most common option first and select it in advance with defaultValue.',
  },
]

const A11Y: Text[] = [
  {
    ja: '選択肢ごとにラベルを付けます。RadioGroupItem の id と FieldLabel の htmlFor を同じにすると、ラベルを押しても選べます。',
    en: 'Label every option. Match id on RadioGroupItem with htmlFor on FieldLabel so that pressing the label also selects it.',
  },
  {
    ja: 'グループの名前は、RadioGroup の aria-labelledby に見出しの id を渡して付けます。',
    en: 'Name the group by passing the id of its heading to aria-labelledby on RadioGroup.',
  },
  {
    ja: 'Tab ではグループの中の 1 つにだけ移ります。矢印キーで隣の選択肢に移り、移った先が選ばれます。',
    en: 'Tab stops on one radio in the group. The arrow keys move to the next option and select it.',
  },
  {
    ja: 'Space で選びます。Enter では選べません。',
    en: 'Space selects the focused option. Enter does not.',
  },
  {
    ja: 'RadioGroup は role="radiogroup"、RadioGroupItem は role="radio" の span で、その隣に見えない input が置かれます。',
    en: 'RadioGroup has role="radiogroup". RadioGroupItem is a span with role="radio", with a hidden input beside it.',
  },
]

const CODE = `import {
  Field,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from '@/components/ui/field'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'

<FieldSet>
  <FieldLegend id="density-legend" variant="label">
    Density
  </FieldLegend>
  <RadioGroup
    aria-labelledby="density-legend"
    name="density"
    value={density}
    onValueChange={setDensity}
  >
    <Field orientation="horizontal">
      <RadioGroupItem id="density-comfortable" value="comfortable" />
      <FieldLabel htmlFor="density-comfortable">Comfortable</FieldLabel>
    </Field>
    <Field orientation="horizontal">
      <RadioGroupItem id="density-compact" value="compact" />
      <FieldLabel htmlFor="density-compact">Compact</FieldLabel>
    </Field>
  </RadioGroup>
</FieldSet>`

export function RadioGroupGuide() {
  const t = useT()
  return (
    <DocPage
      title={{ ja: 'ラジオグループ', en: 'Radio group' }}
      lead={{
        ja: 'いくつかの中から 1 つだけを選ぶ部品です。',
        en: 'A control for picking exactly one of several options.',
      }}
    >
      <DocSection title={{ ja: 'いつ使うか', en: 'When to use' }}>
        <Rules items={WHEN} />
      </DocSection>

      <DocSection
        title={{ ja: '部品と状態', en: 'Parts and states' }}
        lead={{
          ja: 'variant と size はありません。選んだ選択肢には data-checked が付き、primary の色で塗られます。',
          en: 'There is no variant or size. The chosen option carries data-checked and is filled with the primary color.',
        }}
      >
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

      <DocSection title={{ ja: 'よい例とよくない例', en: 'Do and don’t' }}>
        <Examples>
          <Example
            kind="do"
            caption={{
              ja: '見出しで何を選ぶのかを伝え、よく選ばれるものを先に選んでおきます。',
              en: 'A heading says what is chosen, and the common option is selected in advance.',
            }}
          >
            <FieldSet className="w-64">
              <FieldLegend id="radio-guide-density-legend" variant="label">
                {t({ ja: '表示の密度', en: 'Density' })}
              </FieldLegend>
              <RadioGroup
                aria-labelledby="radio-guide-density-legend"
                defaultValue="comfortable"
              >
                <Field orientation="horizontal">
                  <RadioGroupItem
                    id="radio-guide-comfortable-do"
                    value="comfortable"
                  />
                  <FieldLabel htmlFor="radio-guide-comfortable-do">
                    {t({ ja: 'ゆったり', en: 'Comfortable' })}
                  </FieldLabel>
                </Field>
                <Field orientation="horizontal">
                  <RadioGroupItem id="radio-guide-compact-do" value="compact" />
                  <FieldLabel htmlFor="radio-guide-compact-do">
                    {t({ ja: '詰める', en: 'Compact' })}
                  </FieldLabel>
                </Field>
              </RadioGroup>
            </FieldSet>
          </Example>
          <Example
            kind="dont"
            caption={{
              ja: '見出しがないと、何について選んでいるのかが分かりません。',
              en: 'Without a heading, nothing says what the choice is about.',
            }}
          >
            <RadioGroup
              aria-label={t({ ja: '表示の密度', en: 'Density' })}
              className="w-64"
            >
              <Field orientation="horizontal">
                <RadioGroupItem
                  id="radio-guide-comfortable-dont"
                  value="comfortable"
                />
                <FieldLabel htmlFor="radio-guide-comfortable-dont">
                  {t({ ja: 'ゆったり', en: 'Comfortable' })}
                </FieldLabel>
              </Field>
              <Field orientation="horizontal">
                <RadioGroupItem id="radio-guide-compact-dont" value="compact" />
                <FieldLabel htmlFor="radio-guide-compact-dont">
                  {t({ ja: '詰める', en: 'Compact' })}
                </FieldLabel>
              </Field>
            </RadioGroup>
          </Example>
          <Example
            kind="do"
            caption={{
              ja: '名前だけで違いが伝わらないときは、1 行の説明を足します。',
              en: 'When the names alone do not show the difference, add one line of description.',
            }}
          >
            <FieldSet className="w-64">
              <FieldLegend id="radio-guide-role-legend" variant="label">
                {t({ ja: '権限', en: 'Role' })}
              </FieldLegend>
              <RadioGroup
                aria-labelledby="radio-guide-role-legend"
                defaultValue="viewer"
              >
                <Field orientation="horizontal">
                  <RadioGroupItem id="radio-guide-viewer-do" value="viewer" />
                  <FieldContent>
                    <FieldLabel htmlFor="radio-guide-viewer-do">
                      {t({ ja: '閲覧者', en: 'Viewer' })}
                    </FieldLabel>
                    <FieldDescription>
                      {t({
                        ja: '見るだけで、変更はできません。',
                        en: 'Can read but not change anything.',
                      })}
                    </FieldDescription>
                  </FieldContent>
                </Field>
                <Field orientation="horizontal">
                  <RadioGroupItem id="radio-guide-editor-do" value="editor" />
                  <FieldContent>
                    <FieldLabel htmlFor="radio-guide-editor-do">
                      {t({ ja: '編集者', en: 'Editor' })}
                    </FieldLabel>
                    <FieldDescription>
                      {t({
                        ja: '内容を追加し、変更できます。',
                        en: 'Can add and change content.',
                      })}
                    </FieldDescription>
                  </FieldContent>
                </Field>
              </RadioGroup>
            </FieldSet>
          </Example>
          <Example
            kind="dont"
            caption={{
              ja: '選択肢が 1 つだけの RadioGroup は、選び直せません。同意を取るなら Checkbox を使います。',
              en: 'A radio group with one option cannot be undone. Use Checkbox to ask for agreement.',
            }}
          >
            <RadioGroup
              aria-label={t({ ja: '利用規約', en: 'Terms' })}
              className="w-64"
            >
              <Field orientation="horizontal">
                <RadioGroupItem id="radio-guide-terms-dont" value="agree" />
                <FieldLabel htmlFor="radio-guide-terms-dont">
                  {t({ ja: '利用規約に同意する', en: 'I agree to the terms' })}
                </FieldLabel>
              </Field>
            </RadioGroup>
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
