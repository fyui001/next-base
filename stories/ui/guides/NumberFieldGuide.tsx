import { Label } from '@/components/ui/label'
import { NumberField } from '@/components/ui/number-field'
import { Slider, SliderControl, SliderLabel } from '@/components/ui/slider'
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
    ja: '人数や数量のように、1 つ違うと困る数を入れるときに使います。打ち込むことも、ボタンや矢印キーで 1 つずつ変えることもできます。',
    en: 'Use it for a number where being off by one matters, such as a head count or a quantity. People can type it, or change it one step at a time with the buttons or the arrow keys.',
  },
  {
    ja: 'だいたいの値でよく、動かしながら結果を見たいときは Slider を使います。',
    en: 'When a rough value is enough and people watch the result as they change it, use Slider.',
  },
  {
    ja: '電話番号や郵便番号のように、数字でも計算しない値には使いません。Input に inputMode="numeric" を付けます。',
    en: 'Do not use it for digits that are not quantities, such as a phone number or a postal code. Use Input with inputMode="numeric".',
  },
]

const PROPS: { name: string; use: Text }[] = [
  {
    name: 'value / defaultValue',
    use: {
      ja: '数の値。空のときは null です。onValueChange で変化を受けます',
      en: 'The number, or null when empty. onValueChange reports changes',
    },
  },
  {
    name: 'min / max / step',
    use: {
      ja: '下限、上限、1 回で変わる量。ボタンと矢印キーは範囲の外へ出ません。打ち込んだ値は欄を離れるときに範囲へ収まります',
      en: 'The lower bound, the upper bound and the amount of one step. The buttons and arrow keys stay in range; a typed value is brought into range when the field loses focus',
    },
  },
  {
    name: 'format / locale',
    use: {
      ja: 'Intl.NumberFormat の指定。通貨や % の形で出します',
      en: 'Intl.NumberFormat options. Show the value as a currency or a percentage',
    },
  },
  {
    name: 'labels',
    use: {
      ja: '減らすボタンと増やすボタンの読み上げ名。既定は Decrease と Increase',
      en: 'The spoken names of the two buttons. Decrease and Increase by default',
    },
  },
  {
    name: 'id',
    use: {
      ja: '入力欄の id。Label の htmlFor に同じ値を渡します',
      en: 'The id of the input. Pass the same value to htmlFor on Label',
    },
  },
]

const STATES: { name: string; look: Text }[] = [
  {
    name: 'focus-visible',
    look: {
      ja: '入力欄に移ると、枠全体に輪が出ます',
      en: 'When the input has focus, the whole box gets a ring',
    },
  },
  {
    name: 'data-disabled',
    look: {
      ja: '全体が薄くなり、打ち込みもボタンも効きません',
      en: 'The whole field fades; typing and the buttons do nothing',
    },
  },
  {
    name: 'aria-invalid',
    look: {
      ja: '枠が destructive の色になります',
      en: 'The border takes the destructive color',
    },
  },
  {
    name: 'min / max',
    look: {
      ja: '端に着くと、その向きのボタンが使えなくなります',
      en: 'At a bound, the button for that direction is disabled',
    },
  },
]

const WORDING: Text[] = [
  {
    ja: 'ラベルには数えるものを書き、単位が決まっているなら括弧で添えます(「重さ (kg)」)。',
    en: 'Label it with what is counted, and add a fixed unit in brackets: “Weight (kg)”.',
  },
  {
    ja: '通貨や % は format で出し、ラベルに重ねて書きません。',
    en: 'Show a currency or a percentage through format, not again in the label.',
  },
  {
    ja: '範囲があるなら、説明の文で先に伝えます(「1〜10 人」)。',
    en: 'If there is a range, say it beforehand in a description: “1 to 10 people”.',
  },
]

const A11Y: Text[] = [
  {
    ja: '入力欄に名前を付けます。Label の htmlFor と id をそろえるか、aria-label を渡します。',
    en: 'Name the input: match htmlFor on a Label with id, or pass aria-label.',
  },
  {
    ja: '上下の矢印キーで step ずつ、Shift を押しながらだと largeStep(既定 10)ずつ変わります。Home と End で下限と上限へ移ります。',
    en: 'Up and Down change the value by step, or by largeStep (10 by default) with Shift held. Home and End go to the bounds.',
  },
  {
    ja: '2 つのボタンは Tab では止まりません。キーボードでは矢印キーで同じことができます。',
    en: 'Tab does not stop on the two buttons; the arrow keys do the same from the keyboard.',
  },
  {
    ja: 'ボタンの読み上げ名は labels で画面の言葉にします。',
    en: 'Put the names of the buttons in the screen’s language with labels.',
  },
  {
    ja: 'エラーのときは aria-invalid と、理由の文を指す aria-describedby を渡します。',
    en: 'When invalid, pass aria-invalid and aria-describedby pointing at the reason.',
  },
]

const CODE = `import { Label } from '@/components/ui/label'
import { NumberField } from '@/components/ui/number-field'

<Label htmlFor="seats">Seats</Label>
<NumberField
  id="seats"
  value={seats}
  onValueChange={setSeats}
  min={1}
  max={10}
/>

<NumberField
  id="price"
  defaultValue={1200}
  step={100}
  format={{ style: 'currency', currency: 'JPY' }}
  labels={{ decrement: 'Decrease by 100', increment: 'Increase by 100' }}
/>`

export function NumberFieldGuide() {
  const t = useT()
  return (
    <DocPage
      title={{ ja: '数の入力欄', en: 'Number field' }}
      lead={{
        ja: '数を打ち込むか、両脇のボタンで 1 つずつ変える入力欄です。動きは Base UI の NumberField、見た目は next-base が書いています。',
        en: 'A field for typing a number or changing it one step at a time with the buttons on each side. Base UI’s NumberField supplies the behavior; next-base writes the look.',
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
        <div className="grid gap-6 sm:grid-cols-3">
          <div className="grid gap-2">
            <Label htmlFor="guide-nf-count">
              {t({ ja: '数', en: 'Count' })}
            </Label>
            <NumberField id="guide-nf-count" defaultValue={3} min={0} />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="guide-nf-price">
              {t({ ja: '通貨', en: 'Currency' })}
            </Label>
            <NumberField
              id="guide-nf-price"
              defaultValue={1200}
              step={100}
              min={0}
              format={{ style: 'currency', currency: 'JPY' }}
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="guide-nf-percent">
              {t({ ja: '割合', en: 'Percent' })}
            </Label>
            <NumberField
              id="guide-nf-percent"
              defaultValue={0.15}
              step={0.05}
              min={0}
              max={1}
              format={{ style: 'percent' }}
            />
          </div>
        </div>
      </DocSection>

      <DocSection title={{ ja: '状態', en: 'States' }}>
        <div className="grid gap-6 sm:grid-cols-3">
          <div className="grid gap-2">
            <Label htmlFor="guide-nf-default">
              {t({ ja: 'ふつう', en: 'Default' })}
            </Label>
            <NumberField id="guide-nf-default" defaultValue={5} />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="guide-nf-disabled">
              {t({ ja: '使えない', en: 'Disabled' })}
            </Label>
            <NumberField id="guide-nf-disabled" defaultValue={5} disabled />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="guide-nf-invalid">
              {t({ ja: 'エラー', en: 'Invalid' })}
            </Label>
            <NumberField id="guide-nf-invalid" aria-invalid />
          </div>
        </div>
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
              ja: '数えるものをラベルに書き、範囲を min と max で決めます。',
              en: 'Name what is counted in the label and set the range with min and max.',
            }}
          >
            <div className="grid w-48 gap-2">
              <Label htmlFor="guide-nf-do">
                {t({ ja: '人数', en: 'Guests' })}
              </Label>
              <NumberField id="guide-nf-do" defaultValue={2} min={1} max={8} />
            </div>
          </Example>
          <Example
            kind="dont"
            caption={{
              ja: '大きく変わる値を 1 ずつしか変えられないと、何十回も押すことになります。step を合わせるか Slider を使います。',
              en: 'If a value that moves a lot only changes by one, people press dozens of times. Set step to fit, or use Slider.',
            }}
          >
            <div className="grid w-48 gap-2">
              <Label htmlFor="guide-nf-dont">
                {t({ ja: '予算', en: 'Budget' })}
              </Label>
              <NumberField id="guide-nf-dont" defaultValue={50000} />
            </div>
          </Example>
          <Example
            kind="do"
            caption={{
              ja: 'だいたいでよい値は Slider のほうが速く選べます。',
              en: 'For a value that only needs to be rough, Slider is quicker.',
            }}
          >
            <Slider defaultValue={60} className="w-56">
              <SliderLabel>{t({ ja: '音量', en: 'Volume' })}</SliderLabel>
              <SliderControl />
            </Slider>
          </Example>
          <Example
            kind="dont"
            caption={{
              ja: '郵便番号は計算する数ではないので、増減のボタンは要りません。',
              en: 'A postal code is not a quantity, so it needs no step buttons.',
            }}
          >
            <div className="grid w-48 gap-2">
              <Label htmlFor="guide-nf-postal">
                {t({ ja: '郵便番号', en: 'Postal code' })}
              </Label>
              <NumberField
                id="guide-nf-postal"
                defaultValue={1500001}
                format={{ useGrouping: false }}
              />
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
