import { Input } from '@/components/ui/input'
import {
  Slider,
  SliderControl,
  SliderLabel,
  SliderMarks,
  SliderValue,
} from '@/components/ui/slider'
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
    ja: '音量や明るさのように、だいたいの位置で決めればよい値に使います。動かしながら結果を見られる場面に向きます。',
    en: 'Use a slider for a value that only needs to be roughly right, such as volume or brightness. It suits places where people watch the result as they drag.',
  },
  {
    ja: '金額や人数のように、1 つ違うと困る値には Input を使います。両方ほしいときは、つまみの隣に Input を並べます。',
    en: 'For a value where being off by one matters, such as an amount or a head count, use Input. When both are wanted, put an Input beside the slider.',
  },
  {
    ja: '選べる値が 2〜5 個なら RadioGroup か Select を使います。',
    en: 'With two to five possible values, use RadioGroup or Select.',
  },
  {
    ja: '下限と上限の 2 つを選ぶときは、値を配列で渡してつまみを 2 つにします。',
    en: 'To choose a lower and an upper bound, pass the value as an array to get two thumbs.',
  },
]

const PARTS: { name: string; use: Text }[] = [
  {
    name: 'Slider',
    use: {
      ja: '全体。value / defaultValue、min、max、step、disabled、orientation を受けます。値を配列にすると範囲になります',
      en: 'The whole control. Takes value / defaultValue, min, max, step, disabled and orientation. An array value makes it a range',
    },
  },
  {
    name: 'SliderLabel',
    use: {
      ja: '見えるラベル。つまみの読み上げ名になります',
      en: 'The visible label. It becomes the spoken name of the thumb',
    },
  },
  {
    name: 'SliderValue',
    use: {
      ja: 'いまの値。Slider の format と locale で通貨や % の形にできます',
      en: 'The current value. format and locale on Slider turn it into a currency or a percentage',
    },
  },
  {
    name: 'SliderControl',
    use: {
      ja: '線とつまみ。範囲のときは thumbLabels でつまみごとの名前を渡します',
      en: 'The track and the thumbs. For a range, thumbLabels names each thumb',
    },
  },
  {
    name: 'SliderMarks',
    use: {
      ja: '目盛り。数の配列か、{ value, label } の配列を渡します',
      en: 'Tick marks. Pass an array of numbers or of { value, label }',
    },
  },
]

const STATES: { name: string; look: Text }[] = [
  {
    name: 'focus-visible',
    look: {
      ja: 'キーボードで移ると、つまみのまわりに輪が出ます',
      en: 'Reached with the keyboard, the thumb gets a ring',
    },
  },
  {
    name: 'data-dragging',
    look: {
      ja: 'つまんでいるあいだも同じ輪が出ます',
      en: 'The same ring shows while the thumb is held',
    },
  },
  {
    name: 'data-disabled',
    look: {
      ja: '全体が薄くなり、動かせません',
      en: 'The whole control fades and cannot be moved',
    },
  },
  {
    name: 'data-invalid',
    look: {
      ja: 'Field の中でエラーになると、つまみの縁が destructive の色になります',
      en: 'In an invalid Field, the border of the thumb takes the destructive color',
    },
  },
]

const WORDING: Text[] = [
  {
    ja: 'ラベルは、動かすと変わるものを名詞で書きます(「音量」「価格」)。',
    en: 'Label it with a noun for what moving it changes: “Volume”, “Price”.',
  },
  {
    ja: '値には単位を付けます。format に { style: "unit", unit: "percent" } や通貨を渡すと、言語に合った形で出ます。',
    en: 'Show the unit with the value. Passing { style: "unit", unit: "percent" } or a currency as format prints it the way the language expects.',
  },
  {
    ja: '目盛りの数字は 3〜5 個にします。多いと重なります。',
    en: 'Keep the labelled marks to three to five. More than that overlap.',
  },
]

const A11Y: Text[] = [
  {
    ja: '必ず名前を付けます。SliderLabel を置くか、見えるラベルが無いときは thumbLabels で渡します。',
    en: 'Always name it: place a SliderLabel, or pass thumbLabels when there is no visible label.',
  },
  {
    ja: '範囲のときは、2 つのつまみに別の名前を付けます(「下限」「上限」)。',
    en: 'In a range, give the two thumbs different names (“Lowest”, “Highest”).',
  },
  {
    ja: '矢印キーで step ずつ、Page Up / Page Down か Shift + 矢印キーで largeStep ずつ動きます。Home と End で端へ移ります。',
    en: 'Arrow keys move by step; Page Up / Page Down or Shift + arrow move by largeStep. Home and End jump to the ends.',
  },
  {
    ja: 'つまみは 16px ですが、押せる範囲は 32px に広げてあります。',
    en: 'The thumb is 16px, and the area that responds to a press is widened to 32px.',
  },
  {
    ja: '細かい値を選ぶ必要があるなら、つまみだけにしません。Input を並べて、数字でも入れられるようにします。',
    en: 'When a precise value matters, do not offer the slider alone. Add an Input so that the number can be typed.',
  },
  {
    ja: 'name を付けると、フォームの送信に値が入ります。',
    en: 'With name, the form submits the value.',
  },
]

const CODE = `import {
  Slider,
  SliderControl,
  SliderLabel,
  SliderMarks,
  SliderValue,
} from '@/components/ui/slider'

<Slider value={volume} onValueChange={setVolume}>
  <SliderLabel>Volume</SliderLabel>
  <SliderValue />
  <SliderControl />
</Slider>

<Slider
  defaultValue={[2000, 8000]}
  max={10000}
  step={500}
  format={{ style: 'currency', currency: 'JPY' }}
>
  <SliderLabel>Price</SliderLabel>
  <SliderValue />
  <SliderControl thumbLabels={['Lowest price', 'Highest price']} />
  <SliderMarks marks={[0, 5000, 10000]} />
</Slider>`

export function SliderGuide() {
  const t = useT()
  return (
    <DocPage
      title={{ ja: 'スライダー', en: 'Slider' }}
      lead={{
        ja: 'つまみを動かして、範囲の中から値を選ぶ部品です。動きは Base UI、見た目は next-base が書いています。',
        en: 'A control that picks a value from a range by moving a thumb. Base UI supplies the behavior; next-base writes the look.',
      }}
    >
      <DocSection title={{ ja: 'いつ使うか', en: 'When to use' }}>
        <Rules items={WHEN} />
      </DocSection>

      <DocSection
        title={{ ja: '部品', en: 'Parts' }}
        lead={{
          ja: 'Slider の中に、要るものだけを並べます。',
          en: 'Place only the parts you need inside Slider.',
        }}
      >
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

      <DocSection title={{ ja: '種類', en: 'Kinds' }}>
        <div className="grid gap-8 sm:grid-cols-2">
          <Slider defaultValue={40}>
            <SliderLabel>{t({ ja: '値を 1 つ', en: 'One value' })}</SliderLabel>
            <SliderValue />
            <SliderControl />
          </Slider>
          <Slider defaultValue={[20, 70]}>
            <SliderLabel>{t({ ja: '範囲', en: 'A range' })}</SliderLabel>
            <SliderValue />
            <SliderControl
              thumbLabels={[
                t({ ja: '下限', en: 'Lowest' }),
                t({ ja: '上限', en: 'Highest' }),
              ]}
            />
          </Slider>
          <Slider defaultValue={50} step={25}>
            <SliderLabel>
              {t({ ja: '目盛りつき', en: 'With marks' })}
            </SliderLabel>
            <SliderValue />
            <SliderControl />
            <SliderMarks marks={[0, 25, 50, 75, 100]} />
          </Slider>
          <Slider
            defaultValue={0.6}
            max={1}
            step={0.05}
            format={{ style: 'percent' }}
          >
            <SliderLabel>
              {t({ ja: '単位つき', en: 'With a unit' })}
            </SliderLabel>
            <SliderValue />
            <SliderControl />
          </Slider>
          <Slider defaultValue={60} orientation="vertical">
            <SliderLabel>{t({ ja: '縦', en: 'Vertical' })}</SliderLabel>
            <SliderControl />
            <SliderMarks marks={[0, 50, 100]} />
            <SliderValue />
          </Slider>
        </div>
      </DocSection>

      <DocSection title={{ ja: '状態', en: 'States' }}>
        <div className="grid gap-8 sm:grid-cols-2">
          <Slider defaultValue={50}>
            <SliderLabel>{t({ ja: 'ふつう', en: 'Default' })}</SliderLabel>
            <SliderValue />
            <SliderControl />
          </Slider>
          <Slider defaultValue={50} disabled>
            <SliderLabel>{t({ ja: '使えない', en: 'Disabled' })}</SliderLabel>
            <SliderValue />
            <SliderControl />
          </Slider>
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
              ja: 'ラベルと、いまの値を一緒に出します。',
              en: 'Show the label together with the current value.',
            }}
            source={{
              label: 'Nielsen Norman Group — Slider Design',
              href: 'https://www.nngroup.com/articles/gui-slider-controls/',
            }}
          >
            <Slider
              defaultValue={0.4}
              max={1}
              step={0.01}
              format={{ style: 'percent' }}
              className="w-64"
            >
              <SliderLabel>{t({ ja: '音量', en: 'Volume' })}</SliderLabel>
              <SliderValue />
              <SliderControl />
            </Slider>
          </Example>
          <Example
            kind="dont"
            caption={{
              ja: 'ラベルも値も無いと、何をどこまで動かしたのかが分かりません。',
              en: 'Without a label or a value, nobody can tell what was moved or how far.',
            }}
            source={{
              label: 'Carbon Design System — Slider usage',
              href: 'https://carbondesignsystem.com/components/slider/usage/',
            }}
          >
            <Slider defaultValue={40} className="w-64">
              <SliderControl
                thumbLabels={[t({ ja: '名前の無い値', en: 'Unnamed value' })]}
              />
            </Slider>
          </Example>
          <Example
            kind="do"
            caption={{
              ja: '正確な数が要るときは Input を並べます。',
              en: 'When the exact number matters, put an Input beside it.',
            }}
            source={{
              label: 'Carbon Design System — Slider usage',
              href: 'https://carbondesignsystem.com/components/slider/usage/',
            }}
          >
            <div className="flex w-72 items-end gap-3">
              <Slider defaultValue={12} max={50}>
                <SliderLabel>{t({ ja: '人数', en: 'Seats' })}</SliderLabel>
                <SliderControl />
              </Slider>
              <Input
                defaultValue="12"
                inputMode="numeric"
                aria-label={t({ ja: '人数', en: 'Seats' })}
                className="w-16"
              />
            </div>
          </Example>
          <Example
            kind="dont"
            caption={{
              ja: '1〜3 のような小さすぎる範囲には Slider を使いません。',
              en: 'Do not use a slider for a range that is too small, such as 1 to 3.',
            }}
            source={{
              label: 'Carbon Design System — Slider usage',
              href: 'https://carbondesignsystem.com/components/slider/usage/',
            }}
          >
            <Slider defaultValue={1} max={2} className="w-64">
              <SliderLabel>{t({ ja: 'プラン', en: 'Plan' })}</SliderLabel>
              <SliderControl />
              <SliderMarks
                marks={[
                  { value: 0, label: 'Free' },
                  { value: 1, label: 'Pro' },
                  { value: 2, label: 'Team' },
                ]}
              />
            </Slider>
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
