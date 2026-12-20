import { useState } from 'react'
import { FileText, Search, Settings, Users } from 'lucide-react'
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
      ja: '全体の入れ物。label に、読み上げ用の名前を渡します',
      en: 'The container. Pass a name for screen readers in label',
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
      ja: '絞り込みの入力欄。打った字に合う項目だけが残ります',
      en: 'The filter input. Only the items that match the typed text remain',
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
      ja: '項目のまとまり。heading に名前を渡します',
      en: 'A group of items. Pass its name in heading',
    },
  },
  {
    name: 'CommandItem',
    use: {
      ja: '選べる項目。onSelect に選んだときの処理を渡します。keywords に、絞り込みで当てたい別の言葉を渡せます',
      en: 'A selectable item. onSelect runs when it is chosen. keywords adds other words the filter should match',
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
    ja: 'フォーカスは入力欄に置いたまま、上下の矢印キーで項目を移り、Enter で選びます。Home と End で先頭と末尾へ移ります。',
    en: 'Focus stays in the input. The up and down arrow keys move between items and Enter chooses one. Home and End jump to the first and last.',
  },
  {
    ja: '読み上げには、入力欄が combobox、一覧が listbox、項目が option として伝わります。',
    en: 'The input is announced as a combobox, the list as a listbox and each item as an option.',
  },
  {
    ja: 'Command には label を渡します。入力欄の読み上げ用の名前になります。',
    en: 'Pass label to Command. It becomes the name of the input for screen readers.',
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
} from '@/components/ui/command'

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
  <Command label="Search">
    <CommandInput placeholder="Search pages and actions" />
    <CommandList>
      <CommandEmpty>No results found</CommandEmpty>
      <CommandGroup heading="Pages">
        <CommandItem onSelect={() => setOpen(false)}>Users</CommandItem>
        <CommandItem onSelect={() => setOpen(false)}>Settings</CommandItem>
      </CommandGroup>
    </CommandList>
  </Command>
</CommandDialog>`

function PaletteExample() {
  const t = useT()
  const [open, setOpen] = useState(false)
  const label = t({ ja: '検索', en: 'Search' })
  const placeholder = t({
    ja: 'ページや操作を検索',
    en: 'Search pages and actions',
  })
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
        <Command label={label}>
          <CommandInput placeholder={placeholder} />
          <CommandList>
            <CommandEmpty>
              {t({ ja: '見つかりませんでした', en: 'No results found' })}
            </CommandEmpty>
            <CommandGroup heading={t({ ja: 'ページ', en: 'Pages' })}>
              <CommandItem onSelect={() => setOpen(false)}>
                <Users />
                {t({ ja: 'ユーザー', en: 'Users' })}
              </CommandItem>
              <CommandItem onSelect={() => setOpen(false)}>
                <FileText />
                {t({ ja: '請求書', en: 'Invoices' })}
              </CommandItem>
              <CommandItem onSelect={() => setOpen(false)}>
                <Settings />
                {t({ ja: '設定', en: 'Settings' })}
              </CommandItem>
            </CommandGroup>
            <CommandSeparator />
            <CommandGroup heading={t({ ja: '操作', en: 'Actions' })}>
              <CommandItem onSelect={() => setOpen(false)}>
                {t({ ja: 'ユーザーを追加', en: 'Add user' })}
                <CommandShortcut>N</CommandShortcut>
              </CommandItem>
            </CommandGroup>
          </CommandList>
        </Command>
      </CommandDialog>
    </>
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
            <Command
              label={t({ ja: 'ページを検索', en: 'Search pages' })}
              className="h-auto w-64 border"
            >
              <CommandInput
                placeholder={t({ ja: 'ページを検索', en: 'Search pages' })}
              />
              <CommandList>
                <CommandEmpty>
                  {t({ ja: '見つかりませんでした', en: 'No results found' })}
                </CommandEmpty>
                <CommandGroup heading={t({ ja: 'ページ', en: 'Pages' })}>
                  <CommandItem>
                    {t({ ja: 'ユーザー', en: 'Users' })}
                  </CommandItem>
                  <CommandItem>
                    {t({ ja: '請求書', en: 'Invoices' })}
                  </CommandItem>
                  <CommandItem>{t({ ja: '設定', en: 'Settings' })}</CommandItem>
                </CommandGroup>
              </CommandList>
            </Command>
          </Example>
          <Example
            kind="dont"
            caption={{
              ja: '2〜3 個の項目に絞り込みは要りません。DropdownMenu かボタンにします。',
              en: 'Two or three items need no filter. Use DropdownMenu or buttons.',
            }}
          >
            <Command
              label={t({ ja: '操作を検索', en: 'Search actions' })}
              className="h-auto w-64 border"
            >
              <CommandInput
                placeholder={t({ ja: '操作を検索', en: 'Search actions' })}
              />
              <CommandList>
                <CommandItem>{t({ ja: '編集', en: 'Edit' })}</CommandItem>
                <CommandItem>{t({ ja: '削除', en: 'Delete' })}</CommandItem>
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
