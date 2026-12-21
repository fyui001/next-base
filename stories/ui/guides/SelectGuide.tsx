import { Field, FieldDescription, FieldLabel } from '@/components/ui/field'
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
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

const ROLES: { value: string; label: Text }[] = [
  { value: 'admin', label: { ja: '管理者', en: 'Admin' } },
  { value: 'editor', label: { ja: '編集者', en: 'Editor' } },
  { value: 'viewer', label: { ja: '閲覧者', en: 'Viewer' } },
]

const OFFICES: {
  region: Text
  cities: { value: string; label: Text }[]
}[] = [
  {
    region: { ja: '日本', en: 'Japan' },
    cities: [
      { value: 'tokyo', label: { ja: '東京', en: 'Tokyo' } },
      { value: 'osaka', label: { ja: '大阪', en: 'Osaka' } },
    ],
  },
  {
    region: { ja: 'ヨーロッパ', en: 'Europe' },
    cities: [
      { value: 'berlin', label: { ja: 'ベルリン', en: 'Berlin' } },
      { value: 'paris', label: { ja: 'パリ', en: 'Paris' } },
    ],
  },
]

const WHEN: Text[] = [
  {
    ja: '決まった選択肢から 1 つを選んでもらうときに使います。選択肢は押すまで隠れているので、場所を取りません。',
    en: 'Use a select to pick one of a fixed set of options. The options stay hidden until it is pressed, so it takes little room.',
  },
  {
    ja: '選択肢が 5 つくらいまでで、見比べて選んでほしいときは RadioGroup を使います。全部が最初から見えます。',
    en: 'With about five options or fewer that people should compare, use RadioGroup. Every option is visible from the start.',
  },
  {
    ja: 'オンとオフの 2 つだけなら Switch か Checkbox を使います。',
    en: 'For just on and off, use Switch or Checkbox.',
  },
  {
    ja: '自由に書いてもらうものには Input を使います。',
    en: 'Use Input when people write the value freely.',
  },
]

const SIZES: { size: 'default' | 'sm'; use: Text }[] = [
  {
    size: 'default',
    use: {
      ja: 'フォームの中。Input と同じ高さです',
      en: 'Inside forms. The same height as Input',
    },
  },
  {
    size: 'sm',
    use: {
      ja: '表の上の絞り込みやツールバーなど、詰めて並べる場所',
      en: 'Dense places such as the filters above a table and toolbars',
    },
  },
]

const PARTS: { name: string; use: Text }[] = [
  {
    name: 'Select',
    use: {
      ja: '全体です。value / defaultValue、onValueChange、items、disabled、required、name を受け取ります',
      en: 'The root. Takes value / defaultValue, onValueChange, items, disabled, required and name',
    },
  },
  {
    name: 'SelectTrigger',
    use: {
      ja: '押すと選択肢が開くボタンです。幅は中身に合うので、フォームでは className で幅を決めます',
      en: 'The button that opens the options. It is as wide as its content, so set a width with className in forms',
    },
  },
  {
    name: 'SelectValue',
    use: {
      ja: '選んだ値を出します。まだ選んでいないときは placeholder を出します',
      en: 'Shows the chosen value, or placeholder when nothing is chosen yet',
    },
  },
  {
    name: 'SelectContent',
    use: {
      ja: '開いたときの選択肢の入れ物です',
      en: 'The container of the options when open',
    },
  },
  {
    name: 'SelectItem',
    use: {
      ja: '選択肢 1 つです。disabled を付けると選べなくなります',
      en: 'One option. disabled makes it unselectable',
    },
  },
  {
    name: 'SelectGroup / SelectLabel',
    use: {
      ja: '選択肢をまとめ、まとまりに見出しを付けます。SelectLabel は SelectGroup の中に置きます',
      en: 'Group options and give the group a heading. SelectLabel goes inside SelectGroup',
    },
  },
  {
    name: 'SelectSeparator',
    use: {
      ja: 'まとまりの間の線です',
      en: 'A line between groups',
    },
  },
]

const WORDING: Text[] = [
  {
    ja: 'ラベルは、選ぶものの名前を名詞で書きます(「権限」「国」)。',
    en: 'Label it with a noun for what is chosen: “Role”, “Country”.',
  },
  {
    ja: 'placeholder は「権限を選ぶ」のように、何を選ぶのかを書きます。',
    en: 'The placeholder says what to choose: “Choose a role”.',
  },
  {
    ja: '選択肢は短い名詞にそろえ、文にしません。並べる順は、よく選ばれる順か、五十音・アルファベットの順にします。',
    en: 'Keep options as short nouns, not sentences. Order them by how often they are picked, or alphabetically.',
  },
  {
    ja: '選択肢の説明が要るときは、FieldDescription でトリガーの下に書きます。',
    en: 'When the options need explaining, write it below the trigger with FieldDescription.',
  },
]

const A11Y: Text[] = [
  {
    ja: 'SelectTrigger に id を付け、FieldLabel の htmlFor と同じにします。見えるラベルを置けない場所では SelectTrigger に aria-label を付けます。',
    en: 'Give SelectTrigger an id that matches htmlFor on FieldLabel. Where a visible label does not fit, put aria-label on SelectTrigger.',
  },
  {
    ja: 'トリガーは role="combobox" のボタンで、開いた一覧は role="listbox"、選択肢は role="option" になります。',
    en: 'The trigger is a button with role="combobox"; the open list has role="listbox" and each option has role="option".',
  },
  {
    ja: '開いているあいだは矢印キーで選択肢を移れます。文字を打つと、その文字で始まる選択肢に移ります。Esc で閉じます。',
    en: 'While open, the arrow keys move between options, typing a letter jumps to an option that starts with it, and Esc closes the list.',
  },
  {
    ja: 'エラーのときは SelectTrigger に aria-invalid を、Field に data-invalid を付け、FieldError で理由を字で出します。',
    en: 'On error set aria-invalid on SelectTrigger and data-invalid on Field, and show the reason in text with FieldError.',
  },
]

const CODE = `import { Field, FieldLabel } from '@/components/ui/field'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

const roles = [
  { value: 'admin', label: 'Admin' },
  { value: 'editor', label: 'Editor' },
  { value: 'viewer', label: 'Viewer' },
]

<Field>
  <FieldLabel htmlFor="role">Role</FieldLabel>
  <Select items={roles} value={role} onValueChange={setRole}>
    <SelectTrigger id="role" className="w-full">
      <SelectValue placeholder="Choose a role" />
    </SelectTrigger>
    <SelectContent>
      {roles.map((item) => (
        <SelectItem key={item.value} value={item.value}>
          {item.label}
        </SelectItem>
      ))}
    </SelectContent>
  </Select>
</Field>`

export function SelectGuide() {
  const t = useT()
  const items = ROLES.map((role) => ({
    value: role.value,
    label: t(role.label),
  }))
  const options = items.map((item) => (
    <SelectItem key={item.value} value={item.value}>
      {item.label}
    </SelectItem>
  ))
  const offices = OFFICES.flatMap((group) =>
    group.cities.map((city) => ({ value: city.value, label: t(city.label) })),
  )
  const placeholder = t({ ja: '権限を選ぶ', en: 'Choose a role' })
  const roleLabel = t({ ja: '権限', en: 'Role' })

  return (
    <DocPage
      title={{ ja: 'セレクト', en: 'Select' }}
      lead={{
        ja: '押すと選択肢が開き、その中から 1 つを選ぶ部品です。',
        en: 'A control that opens a list of options to pick one from.',
      }}
    >
      <DocSection title={{ ja: 'いつ使うか', en: 'When to use' }}>
        <Rules items={WHEN} />
      </DocSection>

      <DocSection
        title={{ ja: '大きさ', en: 'Size' }}
        lead={{
          ja: '高さは SelectTrigger の size で変えます。',
          en: 'Change the height with size on SelectTrigger.',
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
                <Select items={items} defaultValue="editor">
                  <SelectTrigger
                    size={item.size}
                    aria-label={`${roleLabel} (${item.size})`}
                  >
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>{options}</SelectContent>
                </Select>
              </td>
              <td>
                <TokenName>{item.size}</TokenName>
              </td>
              <td>{t(item.use)}</td>
            </tr>
          ))}
        </DocTable>
      </DocSection>

      <DocSection title={{ ja: '部品', en: 'Parts' }}>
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
              ja: 'items を渡すと、選んだあとのトリガーに選択肢の名前が出ます。',
              en: 'With items, the trigger shows the option’s name after choosing.',
            }}
            source={{
              label: 'Base UI — Select',
              href: 'https://base-ui.com/react/components/select',
            }}
          >
            <Field className="w-56">
              <FieldLabel htmlFor="select-guide-items-do">
                {roleLabel}
              </FieldLabel>
              <Select items={items} defaultValue="editor">
                <SelectTrigger id="select-guide-items-do" className="w-full">
                  <SelectValue placeholder={placeholder} />
                </SelectTrigger>
                <SelectContent>{options}</SelectContent>
              </Select>
            </Field>
          </Example>
          <Example
            kind="dont"
            caption={{
              ja: 'items を渡さないと、トリガーには value(editor)がそのまま出ます。',
              en: 'Without items, the trigger shows the raw value (editor).',
            }}
            source={{
              label: 'Base UI — Select',
              href: 'https://base-ui.com/react/components/select',
            }}
          >
            <Field className="w-56">
              <FieldLabel htmlFor="select-guide-items-dont">
                {roleLabel}
              </FieldLabel>
              <Select defaultValue="editor">
                <SelectTrigger id="select-guide-items-dont" className="w-full">
                  <SelectValue placeholder={placeholder} />
                </SelectTrigger>
                <SelectContent>{options}</SelectContent>
              </Select>
            </Field>
          </Example>
          <Example
            kind="do"
            caption={{
              ja: 'ラベルで何の欄かを伝え、placeholder で何を選ぶかを伝えます。',
              en: 'The label names the field; the placeholder says what to choose.',
            }}
            source={{
              label:
                'Nielsen Norman Group — Placeholders in form fields are harmful',
              href: 'https://www.nngroup.com/articles/form-design-placeholders/',
            }}
          >
            <Field className="w-56">
              <FieldLabel htmlFor="select-guide-label-do">
                {roleLabel}
              </FieldLabel>
              <Select items={items}>
                <SelectTrigger id="select-guide-label-do" className="w-full">
                  <SelectValue placeholder={placeholder} />
                </SelectTrigger>
                <SelectContent>{options}</SelectContent>
              </Select>
              <FieldDescription>
                {t({
                  ja: '閲覧者は見るだけで、変更はできません。',
                  en: 'Viewers can read but not change anything.',
                })}
              </FieldDescription>
            </Field>
          </Example>
          <Example
            kind="dont"
            caption={{
              ja: '「選択してください」だけでは、選んだあとに何の欄だったか分からなくなります。',
              en: 'With only “Please select”, the field has no name once a value is chosen.',
            }}
            source={{
              label:
                'Nielsen Norman Group — Placeholders in form fields are harmful',
              href: 'https://www.nngroup.com/articles/form-design-placeholders/',
            }}
          >
            <div className="w-56">
              <Select items={items}>
                <SelectTrigger aria-label={roleLabel} className="w-full">
                  <SelectValue
                    placeholder={t({
                      ja: '選択してください',
                      en: 'Please select',
                    })}
                  />
                </SelectTrigger>
                <SelectContent>{options}</SelectContent>
              </Select>
            </div>
          </Example>
          <Example
            kind="do"
            caption={{
              ja: '選択肢が多いときは、SelectGroup と SelectLabel でまとめます。',
              en: 'Group many options with SelectGroup and SelectLabel.',
            }}
            source={{
              label: 'Base UI — Select',
              href: 'https://base-ui.com/react/components/select',
            }}
          >
            <Field className="w-56">
              <FieldLabel htmlFor="select-guide-group-do">
                {t({ ja: '拠点', en: 'Office' })}
              </FieldLabel>
              <Select items={offices}>
                <SelectTrigger id="select-guide-group-do" className="w-full">
                  <SelectValue
                    placeholder={t({
                      ja: '拠点を選ぶ',
                      en: 'Choose an office',
                    })}
                  />
                </SelectTrigger>
                <SelectContent>
                  {OFFICES.map((group) => (
                    <SelectGroup key={group.region.en}>
                      <SelectLabel>{t(group.region)}</SelectLabel>
                      {group.cities.map((city) => (
                        <SelectItem key={city.value} value={city.value}>
                          {t(city.label)}
                        </SelectItem>
                      ))}
                    </SelectGroup>
                  ))}
                </SelectContent>
              </Select>
            </Field>
          </Example>
          <Example
            kind="dont"
            caption={{
              ja: '2 つしかない選択肢を Select に隠しません。RadioGroup か Switch にします。',
              en: 'Do not hide two options in a select. Use RadioGroup or Switch.',
            }}
            source={{
              label: 'Nielsen Norman Group — Listbox vs. dropdown list',
              href: 'https://www.nngroup.com/articles/listbox-dropdown/',
            }}
          >
            <Field className="w-56">
              <FieldLabel htmlFor="select-guide-two-dont">
                {t({ ja: '通知', en: 'Notifications' })}
              </FieldLabel>
              <Select
                items={[
                  { value: 'on', label: t({ ja: 'オン', en: 'On' }) },
                  { value: 'off', label: t({ ja: 'オフ', en: 'Off' }) },
                ]}
                defaultValue="on"
              >
                <SelectTrigger id="select-guide-two-dont" className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="on">
                    {t({ ja: 'オン', en: 'On' })}
                  </SelectItem>
                  <SelectItem value="off">
                    {t({ ja: 'オフ', en: 'Off' })}
                  </SelectItem>
                </SelectContent>
              </Select>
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
