import { Fragment, useState } from 'react'
import {
  FileText,
  Search,
  Settings,
  Users,
  type LucideIcon,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
  type CommandEntry,
  type CommandSection,
} from '@/components/ui/command'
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
    ja: 'たくさんの項目から、字を打って絞り込み、1 つを選んでもらうときに使います。',
    en: 'Use a command list to filter many items by typing and pick one.',
  },
  {
    ja: 'どの画面からでも呼び出す検索や操作の一覧には、CommandDialog でダイアログとして出します。',
    en: 'For search and actions that are reachable from every screen, show it in a dialog with CommandDialog.',
  },
  {
    ja: '項目が少なく、絞り込みが要らないなら DropdownMenu を使います。',
    en: 'Use DropdownMenu when there are few items and no need to filter.',
  },
  {
    ja: 'フォームで値を 1 つ選ぶだけなら Select を使います。',
    en: 'Use Select to pick one value in a form.',
  },
]

const PARTS: { name: string; use: Text }[] = [
  {
    name: 'Command',
    use: {
      ja: '全体の入れ物。items に項目を渡します。まとまりに分けるときは { heading, items } の配列にします。項目は value・label を持ち、keywords に絞り込みで当てたい別の言葉を足せます',
      en: 'The container. Pass the entries in items, or an array of { heading, items } to group them. Each entry has value and label, and keywords adds other words the filter should match',
    },
  },
  {
    name: 'CommandDialog',
    use: {
      ja: 'Dialog に入れて出す形。title と description は画面に見えず、読み上げに使われます。初めの値は英語なので、画面の言葉で渡します',
      en: 'The same list inside a Dialog. title and description are not visible and are used by screen readers. Their defaults are English, so pass your own',
    },
  },
  {
    name: 'CommandInput',
    use: {
      ja: '絞り込みの入力欄。打った字に合う項目だけが残ります。aria-label に読み上げ用の名前を渡します',
      en: 'The filter input. Only the items that match the typed text remain. Give it a name for screen readers in aria-label',
    },
  },
  {
    name: 'CommandEmpty',
    use: {
      ja: '合う項目が 1 つもないときに出す文',
      en: 'The text shown when nothing matches',
    },
  },
  {
    name: 'CommandGroup',
    use: {
      ja: '項目のまとまり。CommandList の中で、items の 1 つを section に渡し、項目を描く関数を子に置きます',
      en: 'A group of items. Inside CommandList, pass one of the sections as section, with a function that draws each entry as its child',
    },
  },
  {
    name: 'CommandItem',
    use: {
      ja: '選べる項目。value に項目を、onSelect に選んだときの処理を渡します。子を省くと label が出ます',
      en: 'A selectable item. Pass the entry in value and what to do when it is chosen in onSelect. Without children it shows the label',
    },
  },
  {
    name: 'CommandShortcut',
    use: {
      ja: '項目の右に出すショートカットの表示。表示だけです',
      en: 'Shortcut text on the right of an item. Display only',
    },
  },
]

const WORDING: Text[] = [
  {
    ja: '入力欄の placeholder には、何を探せるかを書きます(「ページや操作を検索」)。',
    en: 'The placeholder says what can be found (“Search pages and actions”).',
  },
  {
    ja: '項目は、移る先なら名詞、操作なら動詞で書きます(「ユーザー」「ユーザーを追加」)。',
    en: 'Use a noun for a destination and a verb for an action (“Users”, “Add user”).',
  },
  {
    ja: 'CommandEmpty には、見つからなかったことをそのまま書きます(「見つかりませんでした」)。',
    en: 'CommandEmpty says plainly that nothing was found (“No results found”).',
  },
  {
    ja: 'まとまりの名前は短い名詞にします(「ページ」「操作」)。',
    en: 'Group headings are short nouns (“Pages”, “Actions”).',
  },
]

const A11Y: Text[] = [
  {
    ja: 'フォーカスは入力欄に置いたまま、上下の矢印キーで項目を移り、Enter で選びます。初めから先頭の項目が選ばれた状態です。',
    en: 'Focus stays in the input. The up and down arrow keys move between items and Enter chooses one. The first item is highlighted from the start.',
  },
  {
    ja: '読み上げには、入力欄が combobox、一覧が listbox、項目が option として伝わります。',
    en: 'The input is announced as a combobox, the list as a listbox and each item as an option.',
  },
  {
    ja: 'CommandInput には aria-label を渡します。入力欄の読み上げ用の名前になります。',
    en: 'Pass aria-label to CommandInput. It becomes the name of the input for screen readers.',
  },
  {
    ja: 'CommandDialog は Dialog と同じく、Esc か外側を押すと閉じます。右上の閉じるボタンは初めは付きません(showCloseButton で付けられます)。',
    en: 'Like Dialog, CommandDialog closes with Esc or a press outside. It has no close button in the corner unless showCloseButton is set.',
  },
]

const CODE = `import { useState } from 'react'
import { Button } from '@/components/ui/button'
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  type CommandSection,
} from '@/components/ui/command'

const sections: CommandSection[] = [
  {
    heading: 'Pages',
    items: [
      { value: 'users', label: 'Users', keywords: ['members'] },
      { value: 'settings', label: 'Settings' },
    ],
  },
]

const [open, setOpen] = useState(false)

<Button variant="outline" onClick={() => setOpen(true)}>
  Search
</Button>
<CommandDialog
  open={open}
  onOpenChange={setOpen}
  title="Search"
  description="Search pages and actions"
>
  <Command items={sections}>
    <CommandInput
      aria-label="Search"
      placeholder="Search pages and actions"
    />
    <CommandEmpty>No results found</CommandEmpty>
    <CommandList>
      {(section: CommandSection) => (
        <CommandGroup key={section.heading} section={section}>
          {(entry) => (
            <CommandItem
              key={entry.value}
              value={entry}
              onSelect={() => setOpen(false)}
            />
          )}
        </CommandGroup>
      )}
    </CommandList>
  </Command>
</CommandDialog>`

interface PaletteEntry extends CommandEntry {
  icon?: LucideIcon
  shortcut?: string
}

function PaletteExample() {
  const t = useT()
  const [open, setOpen] = useState(false)
  const label = t({ ja: '検索', en: 'Search' })
  const placeholder = t({
    ja: 'ページや操作を検索',
    en: 'Search pages and actions',
  })
  const sections: CommandSection<PaletteEntry>[] = [
    {
      heading: t({ ja: 'ページ', en: 'Pages' }),
      items: [
        {
          value: 'users',
          label: t({ ja: 'ユーザー', en: 'Users' }),
          keywords: ['users', 'members'],
          icon: Users,
        },
        {
          value: 'invoices',
          label: t({ ja: '請求書', en: 'Invoices' }),
          keywords: ['invoices'],
          icon: FileText,
        },
        {
          value: 'settings',
          label: t({ ja: '設定', en: 'Settings' }),
          keywords: ['settings'],
          icon: Settings,
        },
      ],
    },
    {
      heading: t({ ja: '操作', en: 'Actions' }),
      items: [
        {
          value: 'add-user',
          label: t({ ja: 'ユーザーを追加', en: 'Add user' }),
          keywords: ['add user'],
          shortcut: 'N',
        },
      ],
    },
  ]
  return (
    <>
      <Button variant="outline" onClick={() => setOpen(true)}>
        <Search data-icon="inline-start" />
        {label}
      </Button>
      <CommandDialog
        open={open}
        onOpenChange={setOpen}
        title={label}
        description={placeholder}
      >
        <Command items={sections}>
          <CommandInput aria-label={label} placeholder={placeholder} />
          <CommandEmpty>
            {t({ ja: '見つかりませんでした', en: 'No results found' })}
          </CommandEmpty>
          <CommandList>
            {(section: CommandSection<PaletteEntry>, index: number) => (
              <Fragment key={section.heading}>
                {index > 0 && <CommandSeparator />}
                <CommandGroup section={section}>
                  {(entry) => (
                    <CommandItem
                      key={entry.value}
                      value={entry}
                      onSelect={() => setOpen(false)}
                    >
                      {entry.icon && <entry.icon />}
                      {entry.label}
                      {entry.shortcut && (
                        <CommandShortcut>{entry.shortcut}</CommandShortcut>
                      )}
                    </CommandItem>
                  )}
                </CommandGroup>
              </Fragment>
            )}
          </CommandList>
        </Command>
      </CommandDialog>
    </>
  )
}

function ListExample({
  label,
  empty,
  sections,
}: {
  label: string
  empty: string
  sections: CommandSection[]
}) {
  return (
    <Command items={sections} className="h-auto w-64 border">
      <CommandInput aria-label={label} placeholder={label} />
      <CommandEmpty>{empty}</CommandEmpty>
      <CommandList>
        {(section: CommandSection) => (
          <CommandGroup key={section.heading} section={section}>
            {(entry) => <CommandItem key={entry.value} value={entry} />}
          </CommandGroup>
        )}
      </CommandList>
    </Command>
  )
}

export function CommandGuide() {
  const t = useT()
  return (
    <DocPage
      title={{ ja: 'コマンド', en: 'Command' }}
      lead={{
        ja: '字を打って絞り込み、項目を選ぶ一覧です。',
        en: 'A list that is filtered by typing and picked from.',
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
          {PARTS.map((item) => (
            <tr key={item.name}>
              <td>
                <TokenName>{item.name}</TokenName>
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
              ja: 'まとまりに名前を付け、合う項目がないときの文を入れます。',
              en: 'Name the groups and include the text for no matches.',
            }}
          >
            <ListExample
              label={t({ ja: 'ページを検索', en: 'Search pages' })}
              empty={t({ ja: '見つかりませんでした', en: 'No results found' })}
              sections={[
                {
                  heading: t({ ja: 'ページ', en: 'Pages' }),
                  items: [
                    {
                      value: 'users',
                      label: t({ ja: 'ユーザー', en: 'Users' }),
                    },
                    {
                      value: 'invoices',
                      label: t({ ja: '請求書', en: 'Invoices' }),
                    },
                    {
                      value: 'settings',
                      label: t({ ja: '設定', en: 'Settings' }),
                    },
                  ],
                },
              ]}
            />
          </Example>
          <Example
            kind="dont"
            caption={{
              ja: '2〜3 個の項目に絞り込みは要りません。DropdownMenu かボタンにします。',
              en: 'Two or three items need no filter. Use DropdownMenu or buttons.',
            }}
          >
            <Command
              items={[
                { value: 'edit', label: t({ ja: '編集', en: 'Edit' }) },
                { value: 'delete', label: t({ ja: '削除', en: 'Delete' }) },
              ]}
              className="h-auto w-64 border"
            >
              <CommandInput
                aria-label={t({ ja: '操作を検索', en: 'Search actions' })}
                placeholder={t({ ja: '操作を検索', en: 'Search actions' })}
              />
              <CommandList>
                {(entry: CommandEntry) => (
                  <CommandItem key={entry.value} value={entry} />
                )}
              </CommandList>
            </Command>
          </Example>
          <Example
            kind="do"
            caption={{
              ja: 'どの画面からも使う検索は、ボタンから CommandDialog で開きます。選んだら閉じます。',
              en: 'Open app-wide search from a button with CommandDialog, and close it on select.',
            }}
          >
            <PaletteExample />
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
