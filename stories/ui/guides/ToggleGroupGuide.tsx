import {
  AlignCenterIcon,
  AlignLeftIcon,
  AlignRightIcon,
  BoldIcon,
  ItalicIcon,
  UnderlineIcon,
} from 'lucide-react'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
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
    ja: 'その場ですぐ効く切り替えをいくつか並べるときに使います。文字の揃え方、表示の切り替え(一覧と格子)、日・週・月などです。',
    en: 'Use it to place several toggles that take effect at once: text alignment, switching a view between list and grid, or day / week / month.',
  },
  {
    ja: '既定では 1 つだけが押された状態になります。multiple を付けると、太字と斜体のように同時にいくつでも押せます。',
    en: 'By default only one item can be pressed. With multiple, any number can be pressed together, like bold and italic.',
  },
  {
    ja: 'フォームの中で 1 つを選んで送る値には RadioGroup を使います。ToggleGroup は送信の値ではなく、画面の見え方を変える操作に向きます。',
    en: 'For a value chosen in a form and submitted, use RadioGroup. ToggleGroup suits controls that change how the screen looks, not submitted values.',
  },
  {
    ja: '内容ごとに別の面を切り替えるなら Tabs を使います。',
    en: 'To switch between separate panels of content, use Tabs.',
  },
]

const PARTS: { name: string; use: Text }[] = [
  {
    name: 'ToggleGroup',
    use: {
      ja: '全体。value / defaultValue(文字列の配列)、multiple、orientation、disabled、variant、size、spacing を受けます',
      en: 'The whole group. Takes value / defaultValue (an array of strings), multiple, orientation, disabled, variant, size and spacing',
    },
  },
  {
    name: 'ToggleGroupItem',
    use: {
      ja: '1 つの切り替え。value で自分の値を、disabled で使えないことを示します',
      en: 'One toggle. value names it; disabled turns it off',
    },
  },
]

const KINDS: { name: string; use: Text }[] = [
  {
    name: 'spacing={2}',
    use: {
      ja: '既定。項目の間をあけて並べます',
      en: 'The default. Items sit apart',
    },
  },
  {
    name: 'spacing={0}',
    use: {
      ja: 'variant="outline" と合わせると、1 本につながった切り替えになります',
      en: 'With variant="outline", the items join into one segmented control',
    },
  },
  {
    name: 'orientation="vertical"',
    use: {
      ja: '縦に並べます。矢印キーは上下で動きます',
      en: 'Stacks the items. The up and down arrow keys move between them',
    },
  },
]

const WORDING: Text[] = [
  {
    ja: 'ToggleGroup 自身に aria-label で、何の切り替えかを書きます(「文字の揃え」)。',
    en: 'Give the group an aria-label that says what it controls: “Text alignment”.',
  },
  {
    ja: '項目の名前は短い名詞にします(「日」「週」「月」)。アイコンだけのときは aria-label を付けます。',
    en: 'Name items with short nouns: “Day”, “Week”, “Month”. Icon-only items take an aria-label.',
  },
]

const A11Y: Text[] = [
  {
    ja: 'ToggleGroup は role="group" を持ち、各項目は aria-pressed を持つ button です。',
    en: 'ToggleGroup has role="group"; each item is a button with aria-pressed.',
  },
  {
    ja: 'Tab ではグループに 1 回だけ止まり、初めて入ったときは押されている項目ではなく先頭の項目に止まります。中では左右の矢印キー(縦のときは上下)で移り、端まで行くと反対の端へ戻ります。Home と End で端へ移ります。',
    en: 'Tab stops on the group once; on first entry it lands on the first item, not the pressed one. Inside, the left and right arrow keys (up and down when vertical) move between items and wrap at the ends. Home and End jump to the ends.',
  },
  {
    ja: '矢印キーは移るだけで、押した状態は変えません。Space か Enter で押します。',
    en: 'Arrow keys only move focus; they do not press. Space or Enter presses.',
  },
  {
    ja: '使えない項目は矢印キーでも飛ばされます。',
    en: 'Disabled items are skipped by the arrow keys too.',
  },
  {
    ja: '1 つだけ選ぶ形でも、押されている項目をもう一度押すと外れて、何も選ばれていない状態になります。必ず 1 つ選ばせたいなら、value を持って空の配列を受け付けないようにします。',
    en: 'Even with single selection, pressing the pressed item again releases it and leaves nothing selected. To always keep one, control value and ignore an empty array.',
  },
]

const CODE = `import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'

<ToggleGroup
  aria-label="Text alignment"
  value={align}
  onValueChange={(next) => next.length && setAlign(next)}
>
  <ToggleGroupItem value="left" aria-label="Align left">
    <AlignLeftIcon />
  </ToggleGroupItem>
  <ToggleGroupItem value="center" aria-label="Align center">
    <AlignCenterIcon />
  </ToggleGroupItem>
</ToggleGroup>

<ToggleGroup multiple variant="outline" aria-label="Text style">
  <ToggleGroupItem value="bold" aria-label="Bold"><BoldIcon /></ToggleGroupItem>
  <ToggleGroupItem value="italic" aria-label="Italic"><ItalicIcon /></ToggleGroupItem>
</ToggleGroup>`

function AlignmentItems({ label }: { label: (en: string) => string }) {
  return (
    <>
      <ToggleGroupItem value="left" aria-label={label('left')}>
        <AlignLeftIcon />
      </ToggleGroupItem>
      <ToggleGroupItem value="center" aria-label={label('center')}>
        <AlignCenterIcon />
      </ToggleGroupItem>
      <ToggleGroupItem value="right" aria-label={label('right')}>
        <AlignRightIcon />
      </ToggleGroupItem>
    </>
  )
}

export function ToggleGroupGuide() {
  const t = useT()
  const alignLabel = (side: string) =>
    t({
      ja: { left: '左揃え', center: '中央揃え', right: '右揃え' }[side] ?? side,
      en: `Align ${side}`,
    })
  const groupLabel = t({ ja: '文字の揃え', en: 'Text alignment' })
  return (
    <DocPage
      title={{ ja: 'トグルグループ', en: 'Toggle group' }}
      lead={{
        ja: 'Toggle をまとめて、1 つまたはいくつかを選ばせる部品です。動きは Base UI が持っています。',
        en: 'Groups toggles so that one or several can be chosen. Base UI supplies the behavior.',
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

      <DocSection title={{ ja: '種類', en: 'Kinds' }}>
        <div className="flex flex-wrap items-start gap-8">
          <ToggleGroup aria-label={groupLabel} defaultValue={['left']}>
            <AlignmentItems label={alignLabel} />
          </ToggleGroup>
          <ToggleGroup
            aria-label={groupLabel}
            variant="outline"
            spacing={0}
            defaultValue={['center']}
          >
            <AlignmentItems label={alignLabel} />
          </ToggleGroup>
          <ToggleGroup
            multiple
            variant="outline"
            aria-label={t({ ja: '文字の飾り', en: 'Text style' })}
            defaultValue={['bold', 'italic']}
          >
            <ToggleGroupItem
              value="bold"
              aria-label={t({ ja: '太字', en: 'Bold' })}
            >
              <BoldIcon />
            </ToggleGroupItem>
            <ToggleGroupItem
              value="italic"
              aria-label={t({ ja: '斜体', en: 'Italic' })}
            >
              <ItalicIcon />
            </ToggleGroupItem>
            <ToggleGroupItem
              value="underline"
              aria-label={t({ ja: '下線', en: 'Underline' })}
            >
              <UnderlineIcon />
            </ToggleGroupItem>
          </ToggleGroup>
          <ToggleGroup
            aria-label={groupLabel}
            orientation="vertical"
            variant="outline"
            defaultValue={['left']}
          >
            <AlignmentItems label={alignLabel} />
          </ToggleGroup>
        </div>
        <DocTable
          head={[
            { ja: '指定', en: 'Prop' },
            { ja: '見た目', en: 'Look' },
          ]}
        >
          {KINDS.map((kind) => (
            <tr key={kind.name}>
              <td>
                <TokenName>{kind.name}</TokenName>
              </td>
              <td>{t(kind.use)}</td>
            </tr>
          ))}
        </DocTable>
      </DocSection>

      <DocSection title={{ ja: '状態', en: 'States' }}>
        <div className="flex flex-wrap items-center gap-8">
          <ToggleGroup
            variant="outline"
            aria-label={t({ ja: '期間', en: 'Range' })}
            defaultValue={['week']}
          >
            <ToggleGroupItem value="day">
              {t({ ja: '日', en: 'Day' })}
            </ToggleGroupItem>
            <ToggleGroupItem value="week">
              {t({ ja: '週', en: 'Week' })}
            </ToggleGroupItem>
            <ToggleGroupItem value="month" disabled>
              {t({ ja: '月', en: 'Month' })}
            </ToggleGroupItem>
          </ToggleGroup>
          <ToggleGroup aria-label={groupLabel} disabled defaultValue={['left']}>
            <AlignmentItems label={alignLabel} />
          </ToggleGroup>
        </div>
      </DocSection>

      <DocSection title={{ ja: 'よい例とよくない例', en: 'Do and don’t' }}>
        <Examples>
          <Example
            kind="do"
            caption={{
              ja: '画面の見え方を変える、すぐ効く切り替えに使います。',
              en: 'Use it for switches that change the view and take effect at once.',
            }}
          >
            <ToggleGroup
              variant="outline"
              spacing={0}
              aria-label={t({ ja: '期間', en: 'Range' })}
              defaultValue={['week']}
            >
              <ToggleGroupItem value="day">
                {t({ ja: '日', en: 'Day' })}
              </ToggleGroupItem>
              <ToggleGroupItem value="week">
                {t({ ja: '週', en: 'Week' })}
              </ToggleGroupItem>
              <ToggleGroupItem value="month">
                {t({ ja: '月', en: 'Month' })}
              </ToggleGroupItem>
            </ToggleGroup>
          </Example>
          <Example
            kind="dont"
            caption={{
              ja: 'フォームで送る選択に使いません。送信の値にならず、ラジオボタンとしても読まれません。RadioGroup を使います。',
              en: 'Do not use it for a choice submitted with a form. It is not submitted and is not read as radio buttons. Use RadioGroup.',
            }}
          >
            <ToggleGroup
              variant="outline"
              aria-label={t({ ja: 'プラン', en: 'Plan' })}
            >
              <ToggleGroupItem value="free">Free</ToggleGroupItem>
              <ToggleGroupItem value="pro">Pro</ToggleGroupItem>
              <ToggleGroupItem value="team">Team</ToggleGroupItem>
            </ToggleGroup>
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
