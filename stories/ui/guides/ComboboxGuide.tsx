import {
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxChipsInput,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxValue,
  useComboboxAnchor,
} from '@/components/ui/combobox'
import { Field, FieldLabel } from '@/components/ui/field'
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
    ja: 'フォームで、多い選択肢(10 個を超えるくらい)から字を打って絞り込み、値を選んでもらうときに使います。',
    en: 'Use a combobox in a form to pick a value from many options, roughly more than ten, by typing to filter.',
  },
  {
    ja: '選べるのは一覧にある値だけです。自由に字を入れてもらう検索欄には Input か Command を使います。',
    en: 'Only values from the list can be chosen. Use Input or Command for a free-text search box.',
  },
  {
    ja: '選択肢が少ないなら Select、2〜5 個なら RadioGroup を使います。',
    en: 'Use Select for a few options and RadioGroup for two to five.',
  },
  {
    ja: '複数を選ぶときは、選んだ値を入力欄の中に小さな札(チップ)として並べます。',
    en: 'For several values, show each chosen one as a small chip inside the input.',
  },
]

const PARTS: { name: string; use: Text }[] = [
  {
    name: 'Combobox',
    use: {
      ja: '全体。items に選択肢を渡します。複数を選ぶときは multiple を付けます。value / defaultValue と onValueChange で値を扱います',
      en: 'The whole. Pass the options in items. Add multiple to choose several. value / defaultValue and onValueChange hold the value',
    },
  },
  {
    name: 'ComboboxInput',
    use: {
      ja: '1 つを選ぶときの入力欄。右に一覧を開くボタンが付きます。showClear で消すボタンも付けます。2 つのボタンの読み上げ名は triggerLabel(初めは Show options)と clearLabel(初めは Clear)です',
      en: 'The input for a single value, with a button on the right that opens the list. showClear adds a clear button. Their spoken names are triggerLabel (Show options by default) and clearLabel (Clear by default)',
    },
  },
  {
    name: 'ComboboxChips / ComboboxChip / ComboboxChipsInput',
    use: {
      ja: '複数を選ぶときの入力欄と、選んだ値の札。ComboboxChip の removeLabel(初めは Remove)が札の × の読み上げ名になります',
      en: 'The input for several values and a chip for each chosen one. removeLabel on ComboboxChip (Remove by default) is the spoken name of its ×',
    },
  },
  {
    name: 'useComboboxAnchor',
    use: {
      ja: '複数を選ぶとき、一覧を札の並びの下にそろえるための ref。ComboboxChips の ref と ComboboxContent の anchor に渡します',
      en: 'A ref that lines the list up under the chips. Pass it to ref on ComboboxChips and to anchor on ComboboxContent',
    },
  },
  {
    name: 'ComboboxContent / ComboboxList / ComboboxItem',
    use: {
      ja: '出てくる一覧と、その中の選択肢。ComboboxList の子は、選択肢を描く関数にします',
      en: 'The popup list and its options. The child of ComboboxList is a function that draws each option',
    },
  },
  {
    name: 'ComboboxEmpty',
    use: {
      ja: '合う選択肢が無いときに出す文。子に渡した文がそのまま出ます',
      en: 'The text shown when nothing matches. It shows whatever you pass as its children',
    },
  },
  {
    name: 'ComboboxGroup / ComboboxLabel / ComboboxCollection / ComboboxSeparator',
    use: {
      ja: '選択肢のまとまり、その見出し、まとまりの中の選択肢、区切り線。items を { value, items } の配列にして使います',
      en: 'A group of options, its heading, the options inside it, and a dividing line. Use them with items as an array of { value, items }',
    },
  },
]

const STATES: { name: string; look: Text }[] = [
  {
    name: 'data-highlighted',
    look: {
      ja: '矢印キーかマウスで選びかけている選択肢に、薄い背景が付きます',
      en: 'The option reached with the arrow keys or the mouse gets a light background',
    },
  },
  {
    name: 'aria-invalid',
    look: {
      ja: '入力欄の縁が destructive の色になります',
      en: 'The border of the input takes the destructive color',
    },
  },
  {
    name: 'disabled',
    look: {
      ja: 'Combobox と ComboboxInput の両方に付けます。全体が薄くなり、入れられません',
      en: 'Set it on both Combobox and ComboboxInput. The control fades and cannot be used',
    },
  },
]

const WORDING: Text[] = [
  {
    ja: 'placeholder には、何を選ぶかを書きます(「都道府県を選ぶ」)。ラベルの代わりにはしません。',
    en: 'The placeholder says what to choose (“Select a prefecture”). It does not replace the label.',
  },
  {
    ja: 'ComboboxEmpty には、見つからなかったことをそのまま書きます(「見つかりませんでした」)。',
    en: 'ComboboxEmpty says plainly that nothing was found (“No results found”).',
  },
  {
    ja: '札の × の読み上げ名には、何を外すかを入れます(「東京都を外す」)。',
    en: 'The spoken name of a chip’s × says what it removes (“Remove Tokyo”).',
  },
]

const A11Y: Text[] = [
  {
    ja: 'FieldLabel の htmlFor と入力欄の id を合わせて、ラベルを読み上げの名前にします。選択肢の一覧にも、同じ名前を ComboboxList の aria-label で渡します。',
    en: 'Match htmlFor on FieldLabel with the input’s id so the label becomes the spoken name. Give the list of options the same name with aria-label on ComboboxList.',
  },
  {
    ja: '字を打つと一覧が開いて絞り込まれます。下の矢印キーでも開きます。上下の矢印キーで選択肢を移り、Enter で選びます。Esc で一覧を閉じます。',
    en: 'Typing opens the list and filters it. The down arrow key opens it too. The up and down arrow keys move between options and Enter chooses one. Esc closes the list.',
  },
  {
    ja: 'フォーカスは入力欄に残ったままです。読み上げには、入力欄が combobox、一覧が listbox、選択肢が option として伝わります。',
    en: 'Focus stays in the input. The input is announced as a combobox, the list as a listbox and each option as an option.',
  },
  {
    ja: '複数を選ぶときは、入力欄が空のまま Backspace を押すと最後の札が外れます。一覧のボタンと札の × は Tab では止まりません。',
    en: 'With several values, Backspace in an empty input removes the last chip. The list button and the chips’ × are skipped by Tab.',
  },
]

const CODE = `import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from '@/components/ui/combobox'
import { Field, FieldLabel } from '@/components/ui/field'

<Field>
  <FieldLabel htmlFor="prefecture">都道府県</FieldLabel>
  <Combobox items={prefectures} value={value} onValueChange={setValue}>
    <ComboboxInput
      id="prefecture"
      placeholder="都道府県を選ぶ"
      triggerLabel="選択肢を開く"
    />
    <ComboboxContent>
      <ComboboxEmpty>見つかりませんでした</ComboboxEmpty>
      <ComboboxList aria-label="都道府県">
        {(item: string) => (
          <ComboboxItem key={item} value={item}>
            {item}
          </ComboboxItem>
        )}
      </ComboboxList>
    </ComboboxContent>
  </Combobox>
</Field>`

const PREFECTURE: Text = { ja: '都道府県', en: 'Prefecture' }
const PICK_PREFECTURE: Text = {
  ja: '都道府県を選ぶ',
  en: 'Select a prefecture',
}

const PREFECTURES = {
  ja: [
    '北海道',
    '青森県',
    '宮城県',
    '東京都',
    '神奈川県',
    '愛知県',
    '京都府',
    '大阪府',
    '兵庫県',
    '広島県',
    '福岡県',
    '沖縄県',
  ],
  en: [
    'Hokkaido',
    'Aomori',
    'Miyagi',
    'Tokyo',
    'Kanagawa',
    'Aichi',
    'Kyoto',
    'Osaka',
    'Hyogo',
    'Hiroshima',
    'Fukuoka',
    'Okinawa',
  ],
}

function SingleExample({
  id,
  items,
  label,
  placeholder,
}: {
  id: string
  items: string[]
  label: Text
  placeholder: Text
}) {
  const t = useT()
  return (
    <Field className="w-64">
      <FieldLabel htmlFor={id}>{t(label)}</FieldLabel>
      <Combobox items={items}>
        <ComboboxInput
          id={id}
          placeholder={t(placeholder)}
          triggerLabel={t({ ja: '選択肢を開く', en: 'Show options' })}
          clearLabel={t({ ja: '消す', en: 'Clear' })}
          showClear
        />
        <ComboboxContent>
          <ComboboxEmpty>
            {t({ ja: '見つかりませんでした', en: 'No results found' })}
          </ComboboxEmpty>
          <ComboboxList aria-label={t(label)}>
            {(item: string) => (
              <ComboboxItem key={item} value={item}>
                {item}
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    </Field>
  )
}

function MultipleExample({ items }: { items: string[] }) {
  const t = useT()
  const anchor = useComboboxAnchor()
  return (
    <Field className="w-64">
      <FieldLabel htmlFor="guide-combobox-multiple">
        {t({ ja: '配送先', en: 'Delivery areas' })}
      </FieldLabel>
      <Combobox items={items} multiple defaultValue={[items[3]]}>
        <ComboboxChips ref={anchor}>
          <ComboboxValue>
            {(selected: string[]) => (
              <>
                {selected.map((item) => (
                  <ComboboxChip
                    key={item}
                    removeLabel={t({
                      ja: `${item}を外す`,
                      en: `Remove ${item}`,
                    })}
                  >
                    {item}
                  </ComboboxChip>
                ))}
                <ComboboxChipsInput
                  id="guide-combobox-multiple"
                  placeholder={
                    selected.length > 0
                      ? ''
                      : t({ ja: '都道府県を足す', en: 'Add prefectures' })
                  }
                />
              </>
            )}
          </ComboboxValue>
        </ComboboxChips>
        <ComboboxContent anchor={anchor}>
          <ComboboxEmpty>
            {t({ ja: '見つかりませんでした', en: 'No results found' })}
          </ComboboxEmpty>
          <ComboboxList aria-label={t({ ja: '配送先', en: 'Delivery areas' })}>
            {(item: string) => (
              <ComboboxItem key={item} value={item}>
                {item}
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    </Field>
  )
}

export function ComboboxGuide() {
  const t = useT()
  const items = PREFECTURES.ja.map((ja, index) =>
    t({ ja, en: PREFECTURES.en[index] }),
  )
  return (
    <DocPage
      title={{ ja: 'コンボボックス', en: 'Combobox' }}
      lead={{
        ja: '字を打って選択肢を絞り込み、一覧から値を選ぶ入力欄です。動きは Base UI の Combobox です。',
        en: 'An input that filters a list of options as you type and picks a value from it. The behavior is Base UI’s Combobox.',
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
        <div className="grid gap-8 sm:grid-cols-2">
          <SingleExample
            id="guide-combobox-single"
            items={items}
            label={PREFECTURE}
            placeholder={PICK_PREFECTURE}
          />
          <MultipleExample items={items} />
        </div>
      </DocSection>

      <DocSection title={{ ja: '状態', en: 'States' }}>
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
            source={{
              label: 'Carbon Design System — Dropdown',
              href: 'https://carbondesignsystem.com/components/dropdown/usage/',
            }}
            caption={{
              ja: '選択肢がとても多いときに使います。',
              en: 'Use it when the list of options is very long.',
            }}
          >
            <SingleExample
              id="guide-combobox-do"
              items={items}
              label={PREFECTURE}
              placeholder={PICK_PREFECTURE}
            />
          </Example>
          <Example
            kind="dont"
            source={{
              label: 'Carbon Design System — Dropdown',
              href: 'https://carbondesignsystem.com/components/dropdown/usage/',
            }}
            caption={{
              ja: '選択肢が 2 つなら、Combobox にせず RadioGroup にします。',
              en: 'With two options, use RadioGroup, not a combobox.',
            }}
          >
            <SingleExample
              id="guide-combobox-dont"
              label={{ ja: '配送', en: 'Delivery' }}
              placeholder={{ ja: '配送を選ぶ', en: 'Select delivery' }}
              items={[
                t({ ja: '通常', en: 'Standard' }),
                t({ ja: '速達', en: 'Express' }),
              ]}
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
