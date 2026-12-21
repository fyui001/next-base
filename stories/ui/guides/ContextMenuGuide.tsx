import { MoreHorizontal } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuTrigger,
} from '@/components/ui/context-menu'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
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
    ja: '右クリック(電話では長押し)で、押した物に対する操作を出すときに使います。ファイルや表の行、キャンバスの上の物に向きます。',
    en: 'Use a context menu to offer actions on the thing that was right-clicked, or long-pressed on a phone, such as a file, a table row or an object on a canvas.',
  },
  {
    ja: '右クリックがあることは画面からは見えません。同じ操作を、見えるボタン(「…」の DropdownMenu)からも必ず出せるようにします。',
    en: 'Nothing on screen shows that a right-click menu exists. Always offer the same actions from a visible button as well, such as a “…” DropdownMenu.',
  },
  {
    ja: 'ボタンを押して出すメニューには DropdownMenu を使います。',
    en: 'Use DropdownMenu for a menu that opens from a button.',
  },
]

const PARTS: { name: string; use: Text }[] = [
  {
    name: 'ContextMenu',
    use: {
      ja: '全体',
      en: 'The whole',
    },
  },
  {
    name: 'ContextMenuTrigger',
    use: {
      ja: '右クリックを受ける場所。キーボードでも開けるように tabIndex={0} と aria-label を渡します',
      en: 'The area that takes the right-click. Pass tabIndex={0} and an aria-label so that it can be opened from the keyboard too',
    },
  },
  {
    name: 'ContextMenuContent',
    use: {
      ja: '出てくるメニュー。押した位置の右下に出ます',
      en: 'The menu. It opens to the lower right of where the press was',
    },
  },
  {
    name: 'ContextMenuItem',
    use: {
      ja: '操作。onClick に処理を渡します。variant="destructive" で削除のような操作を赤くします',
      en: 'An action. Put the work in onClick. variant="destructive" colors actions such as delete',
    },
  },
  {
    name: 'ContextMenuCheckboxItem / ContextMenuRadioGroup / ContextMenuRadioItem',
    use: {
      ja: '入り切りする設定と、いくつかから 1 つを選ぶ設定',
      en: 'An on/off setting, and a choice of one among several',
    },
  },
  {
    name: 'ContextMenuSub / ContextMenuSubTrigger / ContextMenuSubContent',
    use: {
      ja: '入れ子のメニュー。1 段までにします',
      en: 'A nested menu. Keep it to one level',
    },
  },
  {
    name: 'ContextMenuGroup / ContextMenuLabel / ContextMenuSeparator',
    use: {
      ja: 'まとまり、その見出し、区切り線。ContextMenuLabel は ContextMenuGroup の中に置きます',
      en: 'A group, its heading and a dividing line. Put ContextMenuLabel inside a ContextMenuGroup',
    },
  },
  {
    name: 'ContextMenuShortcut',
    use: {
      ja: '右に出すショートカットの表示。表示だけです',
      en: 'Shortcut text on the right. Display only',
    },
  },
]

const WORDING: Text[] = [
  {
    ja: '項目は動詞で書きます(「開く」「名前を変える」「削除」)。',
    en: 'Write items as verbs (“Open”, “Rename”, “Delete”).',
  },
  {
    ja: 'よく使う操作を上に、削除のような取り消せない操作をいちばん下に、区切り線をはさんで置きます。',
    en: 'Put frequent actions at the top and irreversible ones such as delete at the bottom, after a separator.',
  },
]

const A11Y: Text[] = [
  {
    ja: 'キーボードでは、ContextMenuTrigger にフォーカスして Shift + F10 かメニューキーで開きます。どちらもブラウザが右クリックと同じ合図を送ります。',
    en: 'From the keyboard, focus the ContextMenuTrigger and press Shift + F10 or the Menu key. The browser treats both like a right-click.',
  },
  {
    ja: '開いたあとは上下の矢印キーで項目を移り、Enter か Space で選びます。入れ子は右の矢印キーで開き、左の矢印キーで戻ります。Esc で閉じます。',
    en: 'Once open, the up and down arrow keys move between items and Enter or Space chooses one. The right arrow key opens a submenu and the left arrow key goes back. Esc closes the menu.',
  },
  {
    ja: '読み上げには、メニューが menu、項目が menuitem、入り切りが menuitemcheckbox、1 つを選ぶ項目が menuitemradio として伝わります。',
    en: 'Screen readers hear the menu as a menu, items as menuitem, on/off items as menuitemcheckbox and choices as menuitemradio.',
  },
  {
    ja: 'それでも見つけにくいので、同じ操作を見えるボタンからも出します。',
    en: 'It is still hard to discover, so offer the same actions from a visible button.',
  },
]

const CODE = `import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuTrigger,
} from '@/components/ui/context-menu'

<ContextMenu>
  <ContextMenuTrigger tabIndex={0} aria-label={file.name}>
    <FileCard file={file} />
  </ContextMenuTrigger>
  <ContextMenuContent>
    <ContextMenuItem onClick={() => open(file)}>Open</ContextMenuItem>
    <ContextMenuItem onClick={() => rename(file)}>Rename</ContextMenuItem>
    <ContextMenuSeparator />
    <ContextMenuItem variant="destructive" onClick={() => remove(file)}>
      Delete
    </ContextMenuItem>
  </ContextMenuContent>
</ContextMenu>`

export function ContextMenuGuide() {
  const t = useT()
  const file = t({ ja: '見積書.pdf', en: 'quote.pdf' })
  const items = (
    <>
      <ContextMenuItem>
        {t({ ja: '開く', en: 'Open' })}
        <ContextMenuShortcut>⌘O</ContextMenuShortcut>
      </ContextMenuItem>
      <ContextMenuItem>
        {t({ ja: '名前を変える', en: 'Rename' })}
      </ContextMenuItem>
      <ContextMenuSeparator />
      <ContextMenuItem variant="destructive">
        {t({ ja: '削除', en: 'Delete' })}
      </ContextMenuItem>
    </>
  )
  return (
    <DocPage
      title={{ ja: 'コンテキストメニュー', en: 'Context menu' }}
      lead={{
        ja: '右クリックや長押しで、押した物に対する操作を出すメニューです。動きは Base UI の ContextMenu です。',
        en: 'A menu of actions on the thing that was right-clicked or long-pressed. The behavior is Base UI’s ContextMenu.',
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

      <DocSection title={{ ja: 'よい例とよくない例', en: 'Do and don’t' }}>
        <Examples>
          <Example
            kind="do"
            source={{
              label: 'Base UI — Context Menu',
              href: 'https://base-ui.com/react/components/context-menu',
            }}
            caption={{
              ja: '右クリックと同じ操作を、「…」のボタンからも出します。',
              en: 'Offer the same actions from a “…” button as from the right-click.',
            }}
          >
            <div className="flex w-full max-w-64 items-center gap-2">
              <ContextMenu>
                <ContextMenuTrigger
                  tabIndex={0}
                  aria-label={file}
                  className="flex h-10 flex-1 items-center rounded-lg border px-3 text-sm"
                >
                  {file}
                </ContextMenuTrigger>
                <ContextMenuContent>{items}</ContextMenuContent>
              </ContextMenu>
              <DropdownMenu>
                <DropdownMenuTrigger
                  render={
                    <Button
                      variant="outline"
                      size="icon"
                      aria-label={t({ ja: 'その他の操作', en: 'More actions' })}
                    />
                  }
                >
                  <MoreHorizontal />
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem>
                    {t({ ja: '開く', en: 'Open' })}
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    {t({ ja: '名前を変える', en: 'Rename' })}
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem variant="destructive">
                    {t({ ja: '削除', en: 'Delete' })}
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </Example>
          <Example
            kind="dont"
            source={{
              label: 'Base UI — Context Menu',
              href: 'https://base-ui.com/react/components/context-menu',
            }}
            caption={{
              ja: '右クリックにしか操作が無いと、気づかない人は削除も名前の変更もできません。',
              en: 'When the actions exist only behind a right-click, people who never try it cannot rename or delete.',
            }}
          >
            <ContextMenu>
              <ContextMenuTrigger className="flex h-10 w-full max-w-64 items-center rounded-lg border px-3 text-sm">
                {file}
              </ContextMenuTrigger>
              <ContextMenuContent>{items}</ContextMenuContent>
            </ContextMenu>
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
