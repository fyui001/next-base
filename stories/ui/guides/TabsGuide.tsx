import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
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

type Variant = 'default' | 'line'

type Tab = { value: string; label: Text }

const VARIANTS: { variant: Variant; tabs: Tab[]; use: Text }[] = [
  {
    variant: 'default',
    tabs: [
      { value: 'variant-list', label: { ja: '一覧', en: 'List' } },
      { value: 'variant-history', label: { ja: '履歴', en: 'History' } },
    ],
    use: {
      ja: '灰色の地の上に並び、選んでいるタブだけ地の色が変わります。カードの中など、狭い範囲の切り替えに使います',
      en: 'Tabs sit on a gray fill and the selected one changes its fill. Use it to switch a small area, such as inside a card',
    },
  },
  {
    variant: 'line',
    tabs: [
      { value: 'variant-month', label: { ja: '月', en: 'Month' } },
      { value: 'variant-year', label: { ja: '年', en: 'Year' } },
    ],
    use: {
      ja: '地の色がなく、選んでいるタブの下に線が出ます。ページの見出しのすぐ下で、ページの内容全体を切り替えるときに使います',
      en: 'No fill; a line appears under the selected tab. Use it right under a page heading to switch the whole content of the page',
    },
  },
]

const SHORT: Tab[] = [
  { value: 'short-overview', label: { ja: '概要', en: 'Overview' } },
  { value: 'short-members', label: { ja: 'メンバー', en: 'Members' } },
  { value: 'short-settings', label: { ja: '設定', en: 'Settings' } },
]

const MANY: Tab[] = [
  { value: 'many-basics', label: { ja: '基本', en: 'Basics' } },
  { value: 'many-address', label: { ja: '住所', en: 'Address' } },
  { value: 'many-contact', label: { ja: '連絡先', en: 'Contact' } },
  { value: 'many-billing', label: { ja: '支払い', en: 'Billing' } },
  { value: 'many-notices', label: { ja: '通知', en: 'Notices' } },
  { value: 'many-roles', label: { ja: '権限', en: 'Roles' } },
  { value: 'many-logs', label: { ja: 'ログ', en: 'Logs' } },
]

const NOUNS: Tab[] = [
  { value: 'noun-profile', label: { ja: 'プロフィール', en: 'Profile' } },
  { value: 'noun-password', label: { ja: 'パスワード', en: 'Password' } },
]

const SENTENCES: Tab[] = [
  {
    value: 'sentence-profile',
    label: { ja: 'プロフィールを編集する', en: 'Edit your profile' },
  },
  {
    value: 'sentence-password',
    label: { ja: 'パスワードを変更する', en: 'Change your password' },
  },
]

const WHEN: Text[] = [
  {
    ja: '同じ場所で、同じ階層の内容を切り替えて見せるときに使います。',
    en: 'Use tabs to switch between pieces of content at the same level, in the same place.',
  },
  {
    ja: '別のページへ移るものには使いません。リンクを使います。',
    en: 'Do not use tabs for going to another page. Use links.',
  },
  {
    ja: '順番に進む手順には使いません。タブはどれからでも開けるものに使います。',
    en: 'Do not use tabs for steps taken in order. Tabs are for content that can be opened in any order.',
  },
  {
    ja: '中身を同時に見比べたいときは、タブに分けずに並べます。',
    en: 'When people need to compare the contents side by side, lay them out together and do not split them into tabs.',
  },
  {
    ja: '最初に開くタブは Tabs の defaultValue で決めます。外から切り替えるときは value と onValueChange を使います。',
    en: 'Set the tab that opens first with defaultValue on Tabs. To control it from outside, use value and onValueChange.',
  },
]

const WORDING: Text[] = [
  {
    ja: 'ラベルは、中身を表す名詞で短く書きます。',
    en: 'Label each tab with a short noun for its content.',
  },
  {
    ja: '1 つの並びの中では、言葉の形をそろえます。',
    en: 'Keep the labels in one list in the same grammatical form.',
  },
  {
    ja: '英語は文頭だけ大文字にします(Billing history)。',
    en: 'Use sentence case in English (Billing history).',
  },
]

const A11Y: Text[] = [
  {
    ja: 'TabsList は tablist、TabsTrigger は tab、TabsContent は tabpanel の役割を持ち、選んでいるタブに aria-selected が付きます。',
    en: 'TabsList has the tablist role, TabsTrigger the tab role and TabsContent the tabpanel role. The selected tab carries aria-selected.',
  },
  {
    ja: 'Tab でタブの並びに入り、左右の矢印でタブのあいだを移ります。端まで行くと反対の端へ回ります。Home と End で最初と最後へ移ります。',
    en: 'Tab moves into the list and the left and right arrows move between tabs, wrapping around at the ends. Home and End go to the first and the last.',
  },
  {
    ja: '矢印で移っただけでは切り替わりません。Enter か Space で切り替わります。',
    en: 'Moving with the arrows does not switch the content. Enter or Space does.',
  },
  {
    ja: '開いている TabsContent は Tab で移れます。隠れている TabsContent は画面から取り除かれます。',
    en: 'The open TabsContent can be reached with Tab. Hidden TabsContent is removed from the page.',
  },
  {
    ja: '使えないタブは TabsTrigger の disabled で示します。',
    en: 'Mark an unavailable tab with disabled on TabsTrigger.',
  },
]

const CODE = `import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'

<Tabs defaultValue="overview">
  <TabsList>
    <TabsTrigger value="overview">Overview</TabsTrigger>
    <TabsTrigger value="members">Members</TabsTrigger>
  </TabsList>
  <TabsContent value="overview">…</TabsContent>
  <TabsContent value="members">…</TabsContent>
</Tabs>

<Tabs value={tab} onValueChange={setTab}>
  <TabsList variant="line">
    <TabsTrigger value="month">Month</TabsTrigger>
    <TabsTrigger value="year">Year</TabsTrigger>
  </TabsList>
  <TabsContent value="month">…</TabsContent>
  <TabsContent value="year">…</TabsContent>
</Tabs>`

function Sample({ tabs, variant }: { tabs: Tab[]; variant?: Variant }) {
  const t = useT()
  return (
    <Tabs defaultValue={tabs[0].value}>
      <TabsList variant={variant}>
        {tabs.map((tab) => (
          <TabsTrigger key={tab.value} value={tab.value}>
            {t(tab.label)}
          </TabsTrigger>
        ))}
      </TabsList>
      {tabs.map((tab) => (
        <TabsContent
          key={tab.value}
          value={tab.value}
          className="text-muted-foreground"
        >
          {t(tab.label)}
        </TabsContent>
      ))}
    </Tabs>
  )
}

export function TabsGuide() {
  const t = useT()
  return (
    <DocPage
      title={{ ja: 'タブ', en: 'Tabs' }}
      lead={{
        ja: '同じ場所で、内容を切り替えて見せる部品です。',
        en: 'A control that switches the content shown in one place.',
      }}
    >
      <DocSection title={{ ja: 'いつ使うか', en: 'When to use' }}>
        <Rules items={WHEN} />
      </DocSection>

      <DocSection
        title={{ ja: '種類', en: 'Variants' }}
        lead={{
          ja: '見た目は TabsList の variant で変えます。',
          en: 'Change the look with variant on TabsList.',
        }}
      >
        <DocTable
          head={[
            { ja: '見本', en: 'Sample' },
            { ja: 'variant', en: 'variant' },
            { ja: '使いどころ', en: 'Use' },
          ]}
        >
          {VARIANTS.map((item) => (
            <tr key={item.variant}>
              <td>
                <Sample tabs={item.tabs} variant={item.variant} />
              </td>
              <td>
                <TokenName>{item.variant}</TokenName>
              </td>
              <td>{t(item.use)}</td>
            </tr>
          ))}
        </DocTable>
      </DocSection>

      <DocSection title={{ ja: 'よい例とよくない例', en: 'Do and don’t' }}>
        <Examples>
          <Example
            kind="do"
            caption={{
              ja: 'タブは数個までにします。',
              en: 'Keep to a few tabs.',
            }}
            source={{
              label: 'Nielsen Norman Group — Tabs, Used Right',
              href: 'https://www.nngroup.com/articles/tabs-used-right/',
            }}
          >
            <Sample tabs={SHORT} />
          </Example>
          <Example
            kind="dont"
            caption={{
              ja: 'タブが多すぎると、タブの列に入りきりません。',
              en: 'Too many tabs overflow the tab list.',
            }}
            source={{
              label: 'Nielsen Norman Group — Tabs, Used Right',
              href: 'https://www.nngroup.com/articles/tabs-used-right/',
            }}
          >
            <Sample tabs={MANY} />
          </Example>
          <Example
            kind="do"
            caption={{
              ja: 'タブの名前は 1〜2 語にします。',
              en: 'Keep tab labels to one or two words.',
            }}
            source={{
              label: 'Nielsen Norman Group — Tabs, Used Right',
              href: 'https://www.nngroup.com/articles/tabs-used-right/',
            }}
          >
            <Sample tabs={NOUNS} />
          </Example>
          <Example
            kind="dont"
            caption={{
              ja: '長い名前は、ひと目で読み取れません。',
              en: 'Long labels are hard to scan.',
            }}
            source={{
              label: 'Nielsen Norman Group — Tabs, Used Right',
              href: 'https://www.nngroup.com/articles/tabs-used-right/',
            }}
          >
            <Sample tabs={SENTENCES} />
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
