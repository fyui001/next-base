import { useState } from 'react'
import {
  Copy,
  MoreHorizontal,
  Pencil,
  SlidersHorizontal,
  Trash2,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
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
    ja: '1 つのボタンから、いくつかの操作を選んでもらうときに使います。表の行の「その他」や、表示の切り替えに向いています。',
    en: 'Use a dropdown menu to offer several actions from one button. It suits “more” in table rows and display options.',
  },
  {
    ja: 'フォームで値を 1 つ選ぶものには Select を使います。',
    en: 'Use Select to pick one value in a form.',
  },
  {
    ja: '入力欄や説明の文を出したいときは Popover を使います。メニューに入れるのは項目だけです。',
    en: 'Use Popover when you need inputs or a paragraph of text. A menu holds items only.',
  },
  {
    ja: '操作が 1〜2 個なら、メニューに隠さずボタンのまま並べます。',
    en: 'With only one or two actions, show them as buttons instead of hiding them in a menu.',
  },
]

const PARTS: { name: string; use: Text }[] = [
  {
    name: 'DropdownMenuItem',
    use: {
      ja: '押すと何かが起きる項目。押すとメニューが閉じます。消す操作には variant="destructive" を付けます',
      en: 'An item that does something. Pressing it closes the menu. Add variant="destructive" for deleting',
    },
  },
  {
    name: 'DropdownMenuCheckboxItem',
    use: {
      ja: 'オンとオフを切り替える項目。押してもメニューは閉じません',
      en: 'An item that turns on and off. Pressing it keeps the menu open',
    },
  },
  {
    name: 'DropdownMenuRadioGroup',
    use: {
      ja: 'DropdownMenuRadioItem を入れて、1 つだけ選んでもらいます。押してもメニューは閉じません',
      en: 'Holds DropdownMenuRadioItem to pick exactly one. Pressing one keeps the menu open',
    },
  },
  {
    name: 'DropdownMenuLabel',
    use: {
      ja: '項目のまとまりの名前。必ず DropdownMenuGroup の中に置きます。外に置くと、開いたときに例外になります',
      en: 'The name of a group of items. Always inside a DropdownMenuGroup; outside one it throws when the menu opens',
    },
  },
  {
    name: 'DropdownMenuSeparator',
    use: {
      ja: 'まとまりを分ける線',
      en: 'A line between groups',
    },
  },
  {
    name: 'DropdownMenuShortcut',
    use: {
      ja: '項目の右に出すショートカットの表示。表示だけで、キーの処理は別に書きます',
      en: 'Shortcut text on the right of an item. Display only; handling the key is separate',
    },
  },
  {
    name: 'DropdownMenuSub',
    use: {
      ja: 'DropdownMenuSubTrigger と DropdownMenuSubContent で、もう 1 段のメニューを出します',
      en: 'With DropdownMenuSubTrigger and DropdownMenuSubContent, opens one more level',
    },
  },
]

const WORDING: Text[] = [
  {
    ja: '項目は、押すと起きることを動詞で書きます(「編集」「複製」「削除」)。',
    en: 'Label each item with the verb for what it does (“Edit”, “Duplicate”, “Delete”).',
  },
  {
    ja: 'チェックの項目と 1 つ選ぶ項目は、状態の名前を書きます(「メールアドレス」「新しい順」)。',
    en: 'Label checkbox and radio items with the name of the state (“Email”, “Newest first”).',
  },
  {
    ja: '項目は 1 行に収めます。説明が要るなら、メニューではなく別の部品にします。',
    en: 'Keep each item to one line. If it needs explaining, a menu is the wrong component.',
  },
  {
    ja: '消す操作はいちばん下に置き、線で分けます。',
    en: 'Put the deleting action last, below a separator.',
  },
]

const A11Y: Text[] = [
  {
    ja: '上下の矢印キーで項目を移ります。端まで行くと反対の端へ回ります。字を打つと、その字で始まる項目へ移ります。',
    en: 'The up and down arrow keys move between items and wrap around at the ends. Typing moves to the item that starts with those letters.',
  },
  {
    ja: 'Esc か、外側を押すと閉じます。',
    en: 'Esc or a press outside closes it.',
  },
  {
    ja: '読み上げには menu と menuitem として伝わります。リンクやボタンを項目の中に入れ子にしません。',
    en: 'It is announced as a menu with menuitems. Do not nest links or buttons inside an item.',
  },
  {
    ja: 'アイコンだけの開くボタンには aria-label で名前を付けます。',
    en: 'Give an icon-only trigger a name with aria-label.',
  },
]

const CODE = `import { MoreHorizontal } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'

<DropdownMenu>
  <DropdownMenuTrigger
    render={<Button variant="ghost" size="icon" aria-label="More actions" />}
  >
    <MoreHorizontal />
  </DropdownMenuTrigger>
  <DropdownMenuContent align="end" className="w-40">
    <DropdownMenuGroup>
      <DropdownMenuLabel>Actions</DropdownMenuLabel>
      <DropdownMenuItem onClick={edit}>Edit</DropdownMenuItem>
      <DropdownMenuItem onClick={duplicate}>Duplicate</DropdownMenuItem>
    </DropdownMenuGroup>
    <DropdownMenuSeparator />
    <DropdownMenuItem variant="destructive" onClick={remove}>
      Delete
    </DropdownMenuItem>
  </DropdownMenuContent>
</DropdownMenu>`

function RowActionsExample() {
  const t = useT()
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button
            variant="ghost"
            size="icon"
            aria-label={t({ ja: 'その他の操作', en: 'More actions' })}
          />
        }
      >
        <MoreHorizontal />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-40">
        <DropdownMenuItem>
          <Pencil />
          {t({ ja: '編集', en: 'Edit' })}
          <DropdownMenuShortcut>E</DropdownMenuShortcut>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <Copy />
          {t({ ja: '複製', en: 'Duplicate' })}
          <DropdownMenuShortcut>D</DropdownMenuShortcut>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem variant="destructive">
          <Trash2 />
          {t({ ja: '削除', en: 'Delete' })}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

function ColumnsExample() {
  const t = useT()
  const [email, setEmail] = useState(true)
  const [role, setRole] = useState(false)
  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button variant="outline" />}>
        <SlidersHorizontal data-icon="inline-start" />
        {t({ ja: '列', en: 'Columns' })}
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-48">
        <DropdownMenuGroup>
          <DropdownMenuLabel>
            {t({ ja: '表示する列', en: 'Visible columns' })}
          </DropdownMenuLabel>
          <DropdownMenuCheckboxItem checked={email} onCheckedChange={setEmail}>
            {t({ ja: 'メールアドレス', en: 'Email' })}
          </DropdownMenuCheckboxItem>
          <DropdownMenuCheckboxItem checked={role} onCheckedChange={setRole}>
            {t({ ja: '役割', en: 'Role' })}
          </DropdownMenuCheckboxItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

function SortExample() {
  const t = useT()
  const [sort, setSort] = useState('newest')
  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button variant="outline" />}>
        {t({ ja: '並び順', en: 'Sort' })}
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-40">
        <DropdownMenuGroup>
          <DropdownMenuLabel>
            {t({ ja: '並び順', en: 'Sort' })}
          </DropdownMenuLabel>
          <DropdownMenuRadioGroup value={sort} onValueChange={setSort}>
            <DropdownMenuRadioItem value="newest">
              {t({ ja: '新しい順', en: 'Newest first' })}
            </DropdownMenuRadioItem>
            <DropdownMenuRadioItem value="oldest">
              {t({ ja: '古い順', en: 'Oldest first' })}
            </DropdownMenuRadioItem>
            <DropdownMenuRadioItem value="name">
              {t({ ja: '名前順', en: 'By name' })}
            </DropdownMenuRadioItem>
          </DropdownMenuRadioGroup>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

function MixedExample() {
  const t = useT()
  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button variant="outline" />}>
        {t({ ja: '操作', en: 'Actions' })}
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-40">
        <DropdownMenuItem variant="destructive">
          {t({ ja: '削除', en: 'Delete' })}
        </DropdownMenuItem>
        <DropdownMenuItem>{t({ ja: '編集', en: 'Edit' })}</DropdownMenuItem>
        <DropdownMenuItem>OK</DropdownMenuItem>
        <DropdownMenuItem>
          {t({ ja: '複製', en: 'Duplicate' })}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

export function DropdownMenuGuide() {
  const t = useT()
  return (
    <DocPage
      title={{ ja: 'ドロップダウンメニュー', en: 'Dropdown menu' }}
      lead={{
        ja: 'ボタンを押すと、操作の一覧を出す部品です。',
        en: 'A list of actions that opens from a button.',
      }}
    >
      <DocSection title={{ ja: 'いつ使うか', en: 'When to use' }}>
        <Rules items={WHEN} />
      </DocSection>

      <DocSection
        title={{ ja: '項目の種類', en: 'Kinds of items' }}
        lead={{
          ja: 'メニューの幅は開くボタンと同じになり、最小は min-w-32 です。アイコンだけのボタンから開くときは、DropdownMenuContent に w-40 のような幅を付けます。',
          en: 'The menu is as wide as its trigger, with a minimum of min-w-32. When it opens from an icon button, give DropdownMenuContent a width such as w-40.',
        }}
      >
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
            source={{
              label: 'Fluent 2 — Menu',
              href: 'https://fluent2.microsoft.design/components/web/react/core/menu/usage',
            }}
            caption={{
              ja: '動詞で書き、消す操作は線で分けていちばん下に置きます。',
              en: 'Verbs for labels, and the deleting action last, below a separator.',
            }}
          >
            <RowActionsExample />
          </Example>
          <Example
            kind="dont"
            source={{
              label: 'Fluent 2 — Menu',
              href: 'https://fluent2.microsoft.design/components/web/react/core/menu/usage',
            }}
            caption={{
              ja: '消す操作を先頭に置いたり、「OK」のような何が起きるか分からない項目を混ぜたりしません。',
              en: 'Do not put the deleting action first, or mix in items such as “OK” that do not say what happens.',
            }}
          >
            <MixedExample />
          </Example>
          <Example
            kind="do"
            source={{
              label: 'Base UI — Menu',
              href: 'https://base-ui.com/react/components/menu',
            }}
            caption={{
              ja: 'オンとオフの切り替えには、チェックの項目を使います。続けて切り替えられるよう、押しても閉じません。',
              en: 'Use checkbox items for things that turn on and off. The menu stays open so several can be changed.',
            }}
          >
            <ColumnsExample />
          </Example>
          <Example
            kind="do"
            source={{
              label: 'Base UI — Menu',
              href: 'https://base-ui.com/react/components/menu',
            }}
            caption={{
              ja: '1 つだけ選ぶものは DropdownMenuRadioGroup にまとめ、名前を付けます。',
              en: 'Group a pick-one choice in DropdownMenuRadioGroup and give it a label.',
            }}
          >
            <SortExample />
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
