import { Stepper, type StepperStep } from '@/components/ui/stepper'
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
    ja: '申し込みや初期設定のように、決まった順に進む作業で、いまどこにいて、あと何があるかを見せるときに使います。',
    en: 'Use it for work done in a fixed order, such as a sign-up or a first-time setup, to show where people are and what is left.',
  },
  {
    ja: '手順が 2 つだけなら要りません。7 つを超えるなら、作業を分けられないか先に考えます。',
    en: 'Two steps do not need it. Beyond seven, first consider splitting the work.',
  },
  {
    ja: '順番の無い切り替えには Tabs を使います。',
    en: 'For switching between views with no order, use Tabs.',
  },
]

const PROPS: { name: string; use: Text }[] = [
  {
    name: 'steps',
    use: {
      ja: '手順の配列。{ id, title, description?, disabled? }',
      en: 'The steps: { id, title, description?, disabled? }',
    },
  },
  {
    name: 'value',
    use: {
      ja: 'いまの手順の id。前は「済み」、後ろは「まだ」になります',
      en: 'The id of the current step. Steps before it are complete; steps after it are upcoming',
    },
  },
  {
    name: 'onStepChange',
    use: {
      ja: '渡したときだけ、各手順がボタンになり、押すとその id を受けます',
      en: 'Only when given, each step becomes a button that reports its id when pressed',
    },
  },
  {
    name: 'orientation',
    use: {
      ja: 'horizontal(既定)か vertical',
      en: 'horizontal (default) or vertical',
    },
  },
  {
    name: 'labels',
    use: {
      ja: '状態の読み上げ。既定は Completed、Current step、Not started',
      en: 'The spoken state. Completed, Current step and Not started by default',
    },
  },
]

const STATES: { name: string; look: Text }[] = [
  {
    name: 'complete',
    look: {
      ja: '塗りつぶした丸にチェック。後ろの線も primary の色になります',
      en: 'A filled circle with a check; the line after it takes the primary color',
    },
  },
  {
    name: 'current',
    look: {
      ja: '太い縁の丸に番号。aria-current="step" が付きます',
      en: 'A thick-ringed circle with the number, marked aria-current="step"',
    },
  },
  {
    name: 'upcoming',
    look: {
      ja: '細い縁の丸に番号。題は薄い色です',
      en: 'A thin-ringed circle with the number; the title is muted',
    },
  },
  {
    name: 'disabled',
    look: {
      ja: 'ボタンのときだけ。薄くなり、押せません',
      en: 'Only for buttons. It fades and cannot be pressed',
    },
  },
]

const WORDING: Text[] = [
  {
    ja: '題は、その手順でやることを短い名詞で書きます(「お届け先」「支払い」)。',
    en: 'Title each step with a short noun for what is done there: “Shipping”, “Payment”.',
  },
  {
    ja: '補足は description に 1 行で書きます。',
    en: 'Put any detail in description, on one line.',
  },
  {
    ja: '状態の読み上げは labels で画面の言葉にします。',
    en: 'Put the spoken states in the screen’s language with labels.',
  },
]

const A11Y: Text[] = [
  {
    ja: '<ol> で書いているので、何番目で全部で何個かが読み上げで伝わります。aria-label で全体に名前を付けます。',
    en: 'It is an <ol>, so screen readers say the position and the total. Name it with aria-label.',
  },
  {
    ja: 'いまの手順には aria-current="step" が付きます。状態は色だけでなく、読み上げ用の文でも伝えます。',
    en: 'The current step has aria-current="step". The state is told by spoken text as well as by color.',
  },
  {
    ja: 'onStepChange があるときは手順がボタンになり、Tab で順に移って Enter か Space で押せます。無いときは Tab で止まりません。',
    en: 'With onStepChange, the steps are buttons: Tab moves through them, and Enter or Space presses them. Without it, Tab does not stop on them.',
  },
  {
    ja: 'まだ進めない手順は disabled にして、押せないことをはっきりさせます。',
    en: 'Make steps that cannot be reached yet disabled, so it is clear they cannot be pressed.',
  },
]

const CODE = `import { Stepper } from '@/components/ui/stepper'

<Stepper
  aria-label="Checkout"
  steps={[
    { id: 'cart', title: 'Cart' },
    { id: 'shipping', title: 'Shipping' },
    { id: 'payment', title: 'Payment' },
  ]}
  value={step}
  onStepChange={setStep}
/>`

export function StepperGuide() {
  const t = useT()
  const steps: StepperStep[] = [
    { id: 'cart', title: t({ ja: 'カート', en: 'Cart' }) },
    {
      id: 'shipping',
      title: t({ ja: 'お届け先', en: 'Shipping' }),
      description: t({ ja: '住所と日時', en: 'Address and date' }),
    },
    { id: 'payment', title: t({ ja: '支払い', en: 'Payment' }) },
    { id: 'done', title: t({ ja: '完了', en: 'Done' }) },
  ]
  const labels = {
    complete: t({ ja: '済み', en: 'Completed' }),
    current: t({ ja: 'いまの手順', en: 'Current step' }),
    upcoming: t({ ja: 'まだ', en: 'Not started' }),
  }
  return (
    <DocPage
      title={{ ja: 'ステッパー', en: 'Stepper' }}
      lead={{
        ja: '決まった順に進む作業の、手順の並びといまの位置を見せる部品です。部品も動きも next-base が書いています。',
        en: 'A component that shows the steps of ordered work and where people are in it. next-base writes both the behavior and the look.',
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

      <DocSection title={{ ja: '種類', en: 'Kinds' }}>
        <div className="flex flex-col gap-10">
          <Stepper
            aria-label={t({ ja: '横', en: 'Horizontal' })}
            steps={steps}
            value="payment"
            labels={labels}
          />
          <Stepper
            aria-label={t({ ja: '縦', en: 'Vertical' })}
            steps={steps}
            value="shipping"
            orientation="vertical"
            labels={labels}
            className="max-w-xs"
          />
        </div>
      </DocSection>

      <DocSection title={{ ja: '状態', en: 'States' }}>
        <DocTable
          head={[
            { ja: '状態', en: 'State' },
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
              ja: '題は短い名詞にします。',
              en: 'Keep titles to short nouns.',
            }}
          >
            <Stepper
              aria-label={t({ ja: '申し込み', en: 'Sign-up' })}
              steps={[
                { id: 'a', title: t({ ja: '入力', en: 'Details' }) },
                { id: 'b', title: t({ ja: '確認', en: 'Review' }) },
                { id: 'c', title: t({ ja: '完了', en: 'Done' }) },
              ]}
              value="b"
              labels={labels}
            />
          </Example>
          <Example
            kind="dont"
            caption={{
              ja: '手順が多すぎると、横に並べたときに読めなくなります。',
              en: 'Too many steps become unreadable side by side.',
            }}
          >
            <Stepper
              aria-label={t({ ja: '多すぎる手順', en: 'Too many steps' })}
              steps={Array.from({ length: 6 }, (_, index) => ({
                id: String(index),
                title: t({ ja: '手順', en: 'Step' }),
              }))}
              value="3"
              labels={labels}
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
