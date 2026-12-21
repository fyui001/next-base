import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldLabel,
} from '@/components/ui/field'
import { Switch } from '@/components/ui/switch'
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
    ja: '通知やダークモードのように、切り替えた瞬間にオンとオフが変わる設定に使います。',
    en: 'Use a switch for a setting that turns on or off the moment it is flipped, such as notifications or dark mode.',
  },
  {
    ja: '保存や送信のボタンを押したときに反映されるフォームの中では Checkbox を使います。',
    en: 'Inside a form that takes effect when a save or submit button is pressed, use Checkbox.',
  },
  {
    ja: 'いくつかの中から選ぶものには RadioGroup か Select を使います。',
    en: 'Use RadioGroup or Select to choose among several options.',
  },
]

const SIZES: { size: 'default' | 'sm'; use: Text }[] = [
  {
    size: 'default',
    use: {
      ja: '設定の画面など、ふつうの場所',
      en: 'Ordinary places such as settings screens',
    },
  },
  {
    size: 'sm',
    use: {
      ja: '表の行の中やツールバーなど、詰めて並べる場所',
      en: 'Dense places such as table rows and toolbars',
    },
  },
]

const STATES: { name: string; look: Text }[] = [
  {
    name: 'data-checked',
    look: {
      ja: 'オンです。primary の色で塗られ、つまみが右に寄ります',
      en: 'On. Filled with the primary color, and the thumb sits on the right',
    },
  },
  {
    name: 'data-unchecked',
    look: {
      ja: 'オフです。つまみが左に寄ります',
      en: 'Off. The thumb sits on the left',
    },
  },
  {
    name: 'data-disabled',
    look: {
      ja: '薄くなり、切り替えられません',
      en: 'Fades and cannot be flipped',
    },
  },
]

const WORDING: Text[] = [
  {
    ja: 'ラベルは、オンにしたときに有効になるものを名詞で書きます(「メール通知」「ダークモード」)。',
    en: 'Label it with a noun for what turning it on enables: “Email notifications”, “Dark mode”.',
  },
  {
    ja: 'ラベルに「オン」「オフ」「有効にする」を入れません。状態はつまみの位置で分かります。',
    en: 'Leave “on”, “off” and “enable” out of the label. The thumb already shows the state.',
  },
  {
    ja: 'オンとオフでラベルを書き換えません。同じラベルのままにします。',
    en: 'Do not change the label between on and off. Keep the same label.',
  },
  {
    ja: 'オンにすると何が起きるかは、FieldDescription でラベルの下に書きます。',
    en: 'Say what turning it on does below the label with FieldDescription.',
  },
]

const A11Y: Text[] = [
  {
    ja: '必ずラベルを付けます。Switch の id と FieldLabel の htmlFor を同じにすると、ラベルを押しても切り替わります。',
    en: 'Always give it a label. Match id on Switch with htmlFor on FieldLabel so that pressing the label also flips it.',
  },
  {
    ja: 'Tab で移り、Space か Enter で切り替えます。',
    en: 'Reach it with Tab and flip it with Space or Enter.',
  },
  {
    ja: '画面に出るのは role="switch" の span で、その隣に見えない input が置かれます。name を付けると、フォームの送信にこの input の値が入ります。',
    en: 'What shows is a span with role="switch", with a hidden input beside it. With name, the form submits the value of that input.',
  },
  {
    ja: 'disabled のときはキーボードで選べません。なぜ切り替えられないのかを近くに書きます。',
    en: 'A disabled switch cannot take focus. Explain nearby why it cannot be flipped.',
  },
  {
    ja: '押せる範囲は、見えている形の外側まで広げてあります。',
    en: 'The area that responds to a press extends beyond the visible shape.',
  },
]

const CODE = `import {
  Field,
  FieldContent,
  FieldDescription,
  FieldLabel,
} from '@/components/ui/field'
import { Switch } from '@/components/ui/switch'

<Field orientation="horizontal">
  <FieldContent>
    <FieldLabel htmlFor="email-notifications">Email notifications</FieldLabel>
    <FieldDescription>We email you when someone replies.</FieldDescription>
  </FieldContent>
  <Switch
    id="email-notifications"
    checked={enabled}
    onCheckedChange={setEnabled}
  />
</Field>`

export function SwitchGuide() {
  const t = useT()
  return (
    <DocPage
      title={{ ja: 'スイッチ', en: 'Switch' }}
      lead={{
        ja: '設定のオンとオフを、その場で切り替える部品です。',
        en: 'A control that turns a setting on or off in place.',
      }}
    >
      <DocSection title={{ ja: 'いつ使うか', en: 'When to use' }}>
        <Rules items={WHEN} />
      </DocSection>

      <DocSection
        title={{ ja: '大きさ', en: 'Size' }}
        lead={{
          ja: '大きさは size で変えます。variant はありません。',
          en: 'Change the size with size. There is no variant.',
        }}
      >
        <DocTable
          head={[
            { ja: '見本', en: 'Sample' },
            { ja: 'size', en: 'size' },
            { ja: '使いどころ', en: 'Use' },
          ]}
        >
          {SIZES.map((item) => (
            <tr key={item.size}>
              <td>
                <Switch
                  size={item.size}
                  defaultChecked
                  aria-label={`size ${item.size}`}
                />
              </td>
              <td>
                <TokenName>{item.size}</TokenName>
              </td>
              <td>{t(item.use)}</td>
            </tr>
          ))}
        </DocTable>
      </DocSection>

      <DocSection
        title={{ ja: '状態', en: 'States' }}
        lead={{
          ja: '状態は checked / defaultChecked と disabled で決まり、次の data 属性が付きます。',
          en: 'checked / defaultChecked and disabled set the state, and these data attributes follow it.',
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
              <Switch defaultChecked aria-label={t({ ja: 'オン', en: 'On' })} />
            </td>
            <td>
              <TokenName>{STATES[0].name}</TokenName>
            </td>
            <td>{t(STATES[0].look)}</td>
          </tr>
          <tr>
            <td>
              <Switch aria-label={t({ ja: 'オフ', en: 'Off' })} />
            </td>
            <td>
              <TokenName>{STATES[1].name}</TokenName>
            </td>
            <td>{t(STATES[1].look)}</td>
          </tr>
          <tr>
            <td>
              <Switch
                disabled
                aria-label={t({ ja: '使えない状態', en: 'Disabled' })}
              />
            </td>
            <td>
              <TokenName>{STATES[2].name}</TokenName>
            </td>
            <td>{t(STATES[2].look)}</td>
          </tr>
        </DocTable>
      </DocSection>

      <DocSection title={{ ja: 'よい例とよくない例', en: 'Do and don’t' }}>
        <Examples>
          <Example
            kind="do"
            caption={{
              ja: 'オンにすると何が起きるかを書きます。',
              en: 'Say what turning it on does.',
            }}
            source={{
              label: 'Nielsen Norman Group — Toggle-Switch Guidelines',
              href: 'https://www.nngroup.com/articles/toggle-switch-guidelines/',
            }}
          >
            <div className="w-72">
              <Field orientation="horizontal">
                <FieldContent>
                  <FieldLabel htmlFor="switch-guide-mail-do">
                    {t({ ja: 'メール通知', en: 'Email notifications' })}
                  </FieldLabel>
                  <FieldDescription>
                    {t({
                      ja: '返信があったときにメールを送ります。',
                      en: 'We email you when someone replies.',
                    })}
                  </FieldDescription>
                </FieldContent>
                <Switch id="switch-guide-mail-do" defaultChecked />
              </Field>
            </div>
          </Example>
          <Example
            kind="dont"
            caption={{
              ja: 'ラベルに「オフにする」のような動詞を使いません。',
              en: 'Do not use a verb such as “Turn off” in the label.',
            }}
            source={{
              label: 'Carbon Design System — Toggle usage',
              href: 'https://carbondesignsystem.com/components/toggle/usage/',
            }}
          >
            <div className="w-72">
              <Field orientation="horizontal">
                <FieldLabel htmlFor="switch-guide-mail-dont">
                  {t({
                    ja: 'メール通知をオフにする',
                    en: 'Turn off email notifications',
                  })}
                </FieldLabel>
                <Switch id="switch-guide-mail-dont" defaultChecked />
              </Field>
            </div>
          </Example>
          <Example
            kind="do"
            caption={{
              ja: 'ボタンを押して保存するフォームでは Checkbox を使います。',
              en: 'In a form saved with a button, use Checkbox.',
            }}
            source={{
              label: 'Nielsen Norman Group — Toggle-Switch Guidelines',
              href: 'https://www.nngroup.com/articles/toggle-switch-guidelines/',
            }}
          >
            <div className="flex w-72 flex-col gap-4">
              <Field orientation="horizontal">
                <Checkbox id="switch-guide-form-do" defaultChecked />
                <FieldLabel htmlFor="switch-guide-form-do">
                  {t({
                    ja: 'お知らせをメールで受け取る',
                    en: 'Email me updates',
                  })}
                </FieldLabel>
              </Field>
              <div>
                <Button>{t({ ja: '保存', en: 'Save' })}</Button>
              </div>
            </div>
          </Example>
          <Example
            kind="dont"
            caption={{
              ja: '保存のボタンがあるフォームに Switch を置くと、切り替えただけで反映されたように見えます。',
              en: 'A switch in a form with a save button looks as if flipping it already applied the change.',
            }}
            source={{
              label: 'Nielsen Norman Group — Toggle-Switch Guidelines',
              href: 'https://www.nngroup.com/articles/toggle-switch-guidelines/',
            }}
          >
            <div className="flex w-72 flex-col gap-4">
              <Field orientation="horizontal">
                <FieldLabel htmlFor="switch-guide-form-dont">
                  {t({
                    ja: 'お知らせをメールで受け取る',
                    en: 'Email me updates',
                  })}
                </FieldLabel>
                <Switch id="switch-guide-form-dont" defaultChecked />
              </Field>
              <div>
                <Button>{t({ ja: '保存', en: 'Save' })}</Button>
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
