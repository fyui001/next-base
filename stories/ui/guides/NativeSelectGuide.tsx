import { Field, FieldError, FieldLabel } from '@/components/ui/field'
import {
  NativeSelect,
  NativeSelectOptGroup,
  NativeSelectOption,
} from '@/components/ui/native-select'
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
    ja: '決まった選択肢から 1 つを選ぶ部品です。中身はブラウザの select 要素なので、選択肢の一覧はブラウザと OS が出します。',
    en: 'Picks one of a fixed set of options. It is the browser’s own select element, so the browser and the operating system draw the list of options.',
  },
  {
    ja: '電話では OS の選び方(下から出る輪や一覧)になり、指で選びやすくなります。選択肢が多いときや、電話で使われることが多い画面に向きます。',
    en: 'On a phone it opens the system picker, which is easy to use with a finger. It suits long lists and screens used mostly on phones.',
  },
  {
    ja: 'JavaScript が動く前から使え、name を付ければそのままフォームで送られます。',
    en: 'It works before JavaScript runs, and with name it is submitted with the form as is.',
  },
  {
    ja: '選択肢の見た目を画面に合わせたいとき、選択肢にアイコンや説明を添えたいとき、ほかの Select と並べて見た目を揃えたいときは Select を使います。NativeSelect の一覧は、色も文字も変えられません。',
    en: 'Use Select when the list should match the design, when options need icons or descriptions, or when it sits next to other Selects. The list of a NativeSelect cannot be restyled.',
  },
  {
    ja: '選択肢が 5 つくらいまでで、見比べて選んでほしいときは RadioGroup を使います。',
    en: 'With about five options or fewer that should be compared, use RadioGroup.',
  },
]

const COMPARE: { point: Text; native: Text; select: Text }[] = [
  {
    point: { ja: '選択肢の一覧', en: 'The list' },
    native: {
      ja: 'ブラウザと OS が描く。電話では OS の選び方',
      en: 'Drawn by the browser and OS; the system picker on phones',
    },
    select: {
      ja: 'next-base の見た目で描く',
      en: 'Drawn in the next-base look',
    },
  },
  {
    point: { ja: '選択肢の中身', en: 'Option content' },
    native: { ja: '文字だけ', en: 'Text only' },
    select: {
      ja: 'アイコンや説明も置ける',
      en: 'Can hold icons and descriptions',
    },
  },
  {
    point: { ja: 'フォームの送信', en: 'Form submission' },
    native: {
      ja: 'select 要素のまま送られる',
      en: 'Submitted as a select element',
    },
    select: {
      ja: 'name を付けると隠れた input で送られる',
      en: 'With name, submitted through a hidden input',
    },
  },
  {
    point: { ja: 'JavaScript の前', en: 'Before JavaScript' },
    native: { ja: '使える', en: 'Works' },
    select: { ja: '使えない', en: 'Does not work' },
  },
]

const PARTS: { name: string; use: Text }[] = [
  {
    name: 'NativeSelect',
    use: {
      ja: 'select 要素と矢印。size に default か sm を渡します。className は外側の箱に付きます',
      en: 'The select element and its arrow. size is default or sm. className goes on the outer wrapper',
    },
  },
  {
    name: 'NativeSelectOption',
    use: {
      ja: '選択肢 1 つ。option 要素です',
      en: 'One option, an option element',
    },
  },
  {
    name: 'NativeSelectOptGroup',
    use: {
      ja: '選択肢のまとまり。label に見出しを渡します',
      en: 'A group of options. Pass its heading as label',
    },
  },
]

const STATES: { name: string; look: Text }[] = [
  {
    name: 'focus-visible',
    look: {
      ja: '枠が ring の色になり、まわりに輪が出ます',
      en: 'The border takes the ring color and a ring appears',
    },
  },
  {
    name: 'aria-invalid',
    look: {
      ja: '枠と輪が destructive の色になります',
      en: 'The border and ring take the destructive color',
    },
  },
  {
    name: 'disabled',
    look: {
      ja: '全体が薄くなり、選べません',
      en: 'The whole control fades and cannot be used',
    },
  },
]

const WORDING: Text[] = [
  {
    ja: 'ラベルは選ぶものの名前を名詞で書きます(「役割」「国」)。',
    en: 'Label it with a noun for what is chosen: “Role”, “Country”.',
  },
  {
    ja: 'まだ選んでいない状態を見せたいときは、値が空で disabled の選択肢を先頭に置き、「国を選んでください」と書きます。required と合わせると、選ぶまで送信できません。',
    en: 'To show that nothing is chosen yet, put a disabled option with an empty value first, such as “Choose a country”. With required, the form cannot be sent until a choice is made.',
  },
]

const A11Y: Text[] = [
  {
    ja: '必ずラベルを付けます。FieldLabel の htmlFor を select の id に合わせるか、見えるラベルが無いときは aria-label を渡します。',
    en: 'Always label it: point FieldLabel’s htmlFor at the select’s id, or pass aria-label when there is no visible label.',
  },
  {
    ja: 'キーボードの扱いはブラウザのままです。Tab で移り、矢印キーで選び、Space か Alt + ↓ で一覧を開きます(ブラウザと OS によって違います)。',
    en: 'Keyboard handling is the browser’s own: Tab to reach it, arrow keys to choose, Space or Alt + Down to open the list (this varies by browser and OS).',
  },
  {
    ja: '誤りのときは aria-invalid を付け、FieldError の id を aria-describedby で結びます。',
    en: 'When invalid, set aria-invalid and link the FieldError with aria-describedby.',
  },
  {
    ja: '枠は control-border の色で、背景との差が 3:1 あります。',
    en: 'The border uses the control-border color, with 3:1 contrast against the background.',
  },
]

const CODE = `import {
  NativeSelect,
  NativeSelectOption,
} from '@/components/ui/native-select'

<Field>
  <FieldLabel htmlFor="country">Country</FieldLabel>
  <NativeSelect id="country" name="country" defaultValue="" required>
    <NativeSelectOption value="" disabled>Choose a country</NativeSelectOption>
    <NativeSelectOption value="jp">Japan</NativeSelectOption>
    <NativeSelectOption value="de">Germany</NativeSelectOption>
  </NativeSelect>
</Field>`

export function NativeSelectGuide() {
  const t = useT()
  return (
    <DocPage
      title={{ ja: 'ネイティブセレクト', en: 'Native select' }}
      lead={{
        ja: 'ブラウザの select 要素に、next-base の枠と矢印を付けた部品です。',
        en: 'The browser’s select element with the next-base border and arrow.',
      }}
    >
      <DocSection title={{ ja: 'いつ使うか', en: 'When to use' }}>
        <Rules items={WHEN} />
        <DocTable
          head={[
            { ja: '', en: '' },
            { ja: 'NativeSelect', en: 'NativeSelect' },
            { ja: 'Select', en: 'Select' },
          ]}
        >
          {COMPARE.map((row) => (
            <tr key={row.point.en}>
              <td>{t(row.point)}</td>
              <td>{t(row.native)}</td>
              <td>{t(row.select)}</td>
            </tr>
          ))}
        </DocTable>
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
        <div className="grid gap-6 sm:grid-cols-2">
          <Field>
            <FieldLabel htmlFor="guide-native-role">
              {t({ ja: '役割', en: 'Role' })}
            </FieldLabel>
            <NativeSelect id="guide-native-role" defaultValue="editor">
              <NativeSelectOption value="admin">
                {t({ ja: '管理者', en: 'Admin' })}
              </NativeSelectOption>
              <NativeSelectOption value="editor">
                {t({ ja: '編集者', en: 'Editor' })}
              </NativeSelectOption>
              <NativeSelectOption value="viewer">
                {t({ ja: '閲覧者', en: 'Viewer' })}
              </NativeSelectOption>
            </NativeSelect>
          </Field>
          <Field>
            <FieldLabel htmlFor="guide-native-office">
              {t({ ja: '事務所', en: 'Office' })}
            </FieldLabel>
            <NativeSelect id="guide-native-office" defaultValue="tokyo">
              <NativeSelectOptGroup label={t({ ja: '日本', en: 'Japan' })}>
                <NativeSelectOption value="tokyo">
                  {t({ ja: '東京', en: 'Tokyo' })}
                </NativeSelectOption>
                <NativeSelectOption value="osaka">
                  {t({ ja: '大阪', en: 'Osaka' })}
                </NativeSelectOption>
              </NativeSelectOptGroup>
              <NativeSelectOptGroup
                label={t({ ja: 'ヨーロッパ', en: 'Europe' })}
              >
                <NativeSelectOption value="berlin">
                  {t({ ja: 'ベルリン', en: 'Berlin' })}
                </NativeSelectOption>
              </NativeSelectOptGroup>
            </NativeSelect>
          </Field>
          <Field>
            <FieldLabel htmlFor="guide-native-rows">
              {t({ ja: '小さい(sm)', en: 'Small (sm)' })}
            </FieldLabel>
            <NativeSelect id="guide-native-rows" size="sm" defaultValue="20">
              <NativeSelectOption value="10">10</NativeSelectOption>
              <NativeSelectOption value="20">20</NativeSelectOption>
              <NativeSelectOption value="50">50</NativeSelectOption>
            </NativeSelect>
          </Field>
        </div>
      </DocSection>

      <DocSection title={{ ja: '状態', en: 'States' }}>
        <div className="grid gap-6 sm:grid-cols-2">
          <Field data-invalid>
            <FieldLabel htmlFor="guide-native-plan">
              {t({ ja: 'プラン', en: 'Plan' })}
            </FieldLabel>
            <NativeSelect
              id="guide-native-plan"
              defaultValue=""
              aria-invalid
              aria-describedby="guide-native-plan-error"
            >
              <NativeSelectOption value="">
                {t({ ja: 'プランを選んでください', en: 'Choose a plan' })}
              </NativeSelectOption>
              <NativeSelectOption value="pro">Pro</NativeSelectOption>
            </NativeSelect>
            <FieldError id="guide-native-plan-error">
              {t({
                ja: '続けるにはプランを選んでください。',
                en: 'Choose a plan to continue.',
              })}
            </FieldError>
          </Field>
          <Field>
            <FieldLabel htmlFor="guide-native-region">
              {t({ ja: '使えない', en: 'Disabled' })}
            </FieldLabel>
            <NativeSelect id="guide-native-region" disabled defaultValue="ap">
              <NativeSelectOption value="ap">
                {t({ ja: 'アジア太平洋', en: 'Asia Pacific' })}
              </NativeSelectOption>
            </NativeSelect>
          </Field>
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
              ja: '国のように選択肢が多い一覧は、電話で OS の選び方が使える NativeSelect が向きます。',
              en: 'A long list such as countries suits NativeSelect, which uses the system picker on phones.',
            }}
          >
            <Field className="w-56">
              <FieldLabel htmlFor="guide-native-country">
                {t({ ja: '国', en: 'Country' })}
              </FieldLabel>
              <NativeSelect
                id="guide-native-country"
                defaultValue=""
                className="w-full"
              >
                <NativeSelectOption value="" disabled>
                  {t({ ja: '国を選んでください', en: 'Choose a country' })}
                </NativeSelectOption>
                <NativeSelectOption value="jp">
                  {t({ ja: '日本', en: 'Japan' })}
                </NativeSelectOption>
              </NativeSelect>
            </Field>
          </Example>
          <Example
            kind="dont"
            caption={{
              ja: 'はい・いいえの 2 つだけなら、押す回数が増えるだけです。Switch か RadioGroup を使います。',
              en: 'For just yes and no, it only adds a step. Use Switch or RadioGroup.',
            }}
          >
            <Field className="w-56">
              <FieldLabel htmlFor="guide-native-news">
                {t({ ja: 'お知らせを受け取る', en: 'Receive news' })}
              </FieldLabel>
              <NativeSelect
                id="guide-native-news"
                defaultValue="yes"
                className="w-full"
              >
                <NativeSelectOption value="yes">
                  {t({ ja: 'はい', en: 'Yes' })}
                </NativeSelectOption>
                <NativeSelectOption value="no">
                  {t({ ja: 'いいえ', en: 'No' })}
                </NativeSelectOption>
              </NativeSelect>
            </Field>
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
