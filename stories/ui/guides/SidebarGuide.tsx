import { FileText, Home, Inbox, type LucideIcon } from 'lucide-react'
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
} from '@/components/ui/sidebar'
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
    ja: 'next-base のアプリの画面は、components/layout/AppShell.tsx の枠に入っています。AppShell はこの Sidebar(collapsible="icon")で横のナビゲーションを組み、上の帯を足したものです。画面の項目は components/layout/navConfig.tsx に足します。',
    en: 'Screens in the next-base app sit inside the frame of components/layout/AppShell.tsx. AppShell builds its side navigation from this Sidebar (collapsible="icon") and adds the top bar. Add the screen’s entry to components/layout/navConfig.tsx.',
  },
  {
    ja: 'Sidebar を直に使うのは、AppShell の外で別の枠を組むときです。たとえば、AppShell を使わない別のアプリです。',
    en: 'Use Sidebar directly only to build a frame outside AppShell, such as another app that does not use AppShell.',
  },
  {
    ja: 'AppShell の中の画面に、もう 1 つ SidebarProvider を置きません。どちらも同じ Cookie(sidebar_state)に書き、同じ Ctrl+B で開け閉めするので、片方を動かすともう片方の状態も変わります。',
    en: 'Do not put another SidebarProvider inside an AppShell screen. Both write the same cookie (sidebar_state) and answer the same Ctrl+B, so moving one changes the other.',
  },
]

const KINDS: { name: string; use: Text }[] = [
  {
    name: 'collapsible="offcanvas"',
    use: {
      ja: '初めの値。畳むと画面の外へ出て、見えなくなります',
      en: 'The default. Folding moves it off screen',
    },
  },
  {
    name: 'collapsible="icon"',
    use: {
      ja: '畳むとアイコンだけの細い帯になります。マウスを載せるかフォーカスすると、名前がふきだしで出ます',
      en: 'Folding leaves a narrow bar of icons. Hovering or focusing one shows its name in a tooltip',
    },
  },
  {
    name: 'collapsible="none"',
    use: {
      ja: '畳めません。いつも開いたままです',
      en: 'It cannot be folded and is always open',
    },
  },
  {
    name: 'variant',
    use: {
      ja: 'sidebar(画面の端に付く)、floating(角の丸い浮いた面)、inset(中身の面を一段下げる)',
      en: 'sidebar (attached to the edge), floating (a rounded panel that floats) or inset (the content sits in a raised panel)',
    },
  },
]

const PARTS: { name: string; use: Text }[] = [
  {
    name: 'SidebarProvider',
    use: {
      ja: '開いているかどうかを持つ入れ物。Sidebar と SidebarInset を中に置きます。defaultOpen、open と onOpenChange を受けます',
      en: 'Holds whether it is open. Put Sidebar and SidebarInset inside. Takes defaultOpen, or open and onOpenChange',
    },
  },
  {
    name: 'Sidebar',
    use: {
      ja: '横の帯。md より狭い画面では、帯の代わりに Sheet で開きます。そのときの読み上げの見出しと説明を labels={{ title, description }} で渡します(初めは Sidebar と Displays the mobile sidebar.)',
      en: 'The side bar. Below md it opens as a Sheet instead. Pass the spoken title and description for that case in labels={{ title, description }} (Sidebar and Displays the mobile sidebar. by default)',
    },
  },
  {
    name: 'SidebarTrigger',
    use: {
      ja: '開け閉めのボタン。label が読み上げの名前です(初めは Toggle Sidebar)',
      en: 'The button that opens and closes it. label is its spoken name (Toggle Sidebar by default)',
    },
  },
  {
    name: 'SidebarRail',
    use: {
      ja: '帯の端の、押すと開け閉めできる細い場所。マウス向けで、Tab では止まりません。label が名前です',
      en: 'A thin strip on the edge that toggles it when pressed. It is for the mouse and is skipped by Tab. label is its name',
    },
  },
  {
    name: 'SidebarHeader / SidebarContent / SidebarFooter',
    use: {
      ja: '帯の上、真ん中(はみ出すとスクロール)、下',
      en: 'The top, the middle (it scrolls when full) and the bottom of the bar',
    },
  },
  {
    name: 'SidebarGroup / SidebarGroupLabel / SidebarGroupContent',
    use: {
      ja: '項目のまとまりと、その見出し',
      en: 'A group of items and its heading',
    },
  },
  {
    name: 'SidebarMenu / SidebarMenuItem / SidebarMenuButton',
    use: {
      ja: '項目の並びと 1 つの項目。SidebarMenuButton は render={<a href="…" />} でリンクにします。isActive は見た目だけなので、いまのページには aria-current="page" も付けます。tooltip に畳んだときの名前を渡します',
      en: 'The list of items and one item. Make SidebarMenuButton a link with render={<a href="…" />}. isActive only changes the look, so also add aria-current="page" on the current page. Pass the name shown when folded in tooltip',
    },
  },
  {
    name: 'SidebarMenuBadge / SidebarMenuSub / SidebarInput / SidebarSeparator',
    use: {
      ja: '項目の右の数、入れ子の項目、帯の中の検索欄、区切り線',
      en: 'A count on the right of an item, nested items, a search input in the bar, and a dividing line',
    },
  },
  {
    name: 'SidebarInset',
    use: {
      ja: '帯の横の中身。main 要素として描かれます',
      en: 'The content beside the bar. It renders a main element',
    },
  },
]

const WORDING: Text[] = [
  {
    ja: '項目は移る先の画面の名前にします(「受信箱」「書類」)。',
    en: 'Name each item after the screen it opens (“Inbox”, “Documents”).',
  },
  {
    ja: 'SidebarTrigger の label は、何を開け閉めするかを書きます(「ナビゲーションを開閉」)。',
    en: 'The label of SidebarTrigger says what it opens and closes (“Toggle navigation”).',
  },
]

const A11Y: Text[] = [
  {
    ja: 'SidebarTrigger は Enter か Space で開け閉めします。どこにフォーカスがあっても、Ctrl + B(Mac では ⌘ + B)で開け閉めできます。',
    en: 'SidebarTrigger toggles it with Enter or Space. From anywhere on the page, Ctrl + B (⌘ + B on a Mac) does the same.',
  },
  {
    ja: '電話の幅では Sheet として開き、フォーカスは中に移ります。Esc か外側を押すと閉じます。',
    en: 'On phones it opens as a Sheet and focus moves inside. Esc or a press outside closes it.',
  },
  {
    ja: 'アイコンだけに畳んでも、項目の名前は読み上げに残ります。見える人には tooltip で名前を出します。',
    en: 'When folded to icons, the item names are still announced. Sighted people see them in the tooltip.',
  },
  {
    ja: '開け閉めの状態は sidebar_state という Cookie に 1 年残ります(名前は lib/sidebar.ts)。ルートの layout がこれを読み、最初の描画から畳んだ形で出します。',
    en: 'The open state is kept for a year in a cookie named sidebar_state (its name is in lib/sidebar.ts). The root layout reads it, so the first paint already shows the collapsed bar.',
  },
]

const CODE = `import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
} from '@/components/ui/sidebar'

<SidebarProvider>
  <Sidebar
    collapsible="icon"
    labels={{ title: 'Help', description: 'Chapters of the help pages' }}
  >
    <SidebarContent>
      <SidebarGroup>
        <SidebarGroupLabel>Chapters</SidebarGroupLabel>
        <SidebarGroupContent>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton
                render={<a href="/help/start" />}
                isActive
                aria-current="page"
                tooltip="Getting started"
              >
                <BookOpen />
                <span>Getting started</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroupContent>
      </SidebarGroup>
    </SidebarContent>
  </Sidebar>
  <SidebarInset>
    <SidebarTrigger label="Toggle chapters" />
    <HelpPage />
  </SidebarInset>
</SidebarProvider>`

function Frame({
  collapsible,
  defaultOpen,
}: {
  collapsible: 'offcanvas' | 'icon'
  defaultOpen: boolean
}) {
  const t = useT()
  const items: { title: string; icon: LucideIcon }[] = [
    { title: t({ ja: 'ホーム', en: 'Home' }), icon: Home },
    { title: t({ ja: '受信箱', en: 'Inbox' }), icon: Inbox },
    { title: t({ ja: '書類', en: 'Documents' }), icon: FileText },
  ]
  const label = t({ ja: 'ナビゲーションを開閉', en: 'Toggle navigation' })
  return (
    <div className="relative h-72 w-full transform-gpu overflow-hidden rounded-xl border">
      <SidebarProvider defaultOpen={defaultOpen} className="h-full min-h-0">
        <Sidebar
          collapsible={collapsible}
          className="absolute h-full"
          labels={{
            title: t({ ja: 'ナビゲーション', en: 'Navigation' }),
            description: t({ ja: '画面の一覧', en: 'List of screens' }),
          }}
        >
          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupLabel>
                {t({ ja: 'ワークスペース', en: 'Workspace' })}
              </SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {items.map((item, index) => (
                    <SidebarMenuItem key={item.title}>
                      <SidebarMenuButton
                        render={<a href="#" />}
                        isActive={index === 0}
                        aria-current={index === 0 ? 'page' : undefined}
                        tooltip={item.title}
                      >
                        <item.icon />
                        <span>{item.title}</span>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </SidebarContent>
        </Sidebar>
        <SidebarInset className="min-w-0">
          <div className="flex h-12 items-center gap-2 border-b px-3">
            <SidebarTrigger label={label} />
            <span className="text-sm font-medium">{items[0].title}</span>
          </div>
          <div className="flex flex-col gap-3 p-4">
            <div className="h-12 rounded-lg bg-muted" />
            <div className="h-12 rounded-lg bg-muted" />
          </div>
        </SidebarInset>
      </SidebarProvider>
    </div>
  )
}

export function SidebarGuide() {
  const t = useT()
  return (
    <DocPage
      title={{ ja: 'サイドバー', en: 'Sidebar' }}
      lead={{
        ja: '画面の横に置くナビゲーションの帯です。畳むことができ、電話の幅では Sheet で開きます。',
        en: 'A navigation bar at the side of the screen. It can be folded, and on phones it opens as a Sheet.',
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
        <DocTable
          head={[
            { ja: '指定', en: 'Option' },
            { ja: '動き', en: 'Behavior' },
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

      <DocSection title={{ ja: 'よい例とよくない例', en: 'Do and don’t' }}>
        <Examples>
          <Example
            kind="do"
            caption={{
              ja: 'アイコンだけに畳めるようにします。',
              en: 'Let it fold to icons.',
            }}
            source={{
              label: 'shadcn/ui — Sidebar',
              href: 'https://ui.shadcn.com/docs/components/sidebar',
            }}
          >
            <Frame collapsible="icon" defaultOpen={false} />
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
