import {
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarSeparator,
  MenubarShortcut,
  MenubarTrigger,
} from '@/components/ui/menubar'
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
    ja: 'エディタや描画の道具のように、操作がとても多いアプリで、デスクトップのアプリと同じ「ファイル」「編集」「表示」の並びを置くときに使います。',
    en: 'Use a menubar in apps with many commands, such as an editor or a drawing tool, to give the familiar desktop row of “File”, “Edit”, “View”.',
  },
  {
    ja: 'ページを移るためのリンクの並びには NavigationMenu を、ボタン 1 つから出すメニューには DropdownMenu を使います。',
    en: 'Use NavigationMenu for a row of links to other pages, and DropdownMenu for a menu behind one button.',
  },
  {
    ja: 'ふつうの業務画面では、操作はボタンとして画面に出すほうが見つけやすくなります。',
    en: 'On an ordinary business screen, actions are easier to find as visible buttons.',
  },
]

const PARTS: { name: string; use: Text }[] = [
  {
    name: 'Menubar',
    use: {
      ja: '横に並ぶ帯。aria-label に何のメニューかを渡します',
      en: 'The horizontal bar. Pass what it is for in aria-label',
    },
  },
  {
    name: 'MenubarMenu / MenubarTrigger',
    use: {
      ja: '1 つのメニューと、帯に並ぶその名前',
      en: 'One menu, and its name on the bar',
    },
  },
  {
    name: 'MenubarContent',
    use: {
      ja: '名前の下に出るメニュー',
      en: 'The menu that opens below the name',
    },
  },
  {
    name: 'MenubarItem',
    use: {
      ja: '操作。onClick に処理を渡します。variant="destructive" で取り消せない操作を赤くします',
      en: 'A command. Put the work in onClick. variant="destructive" colors irreversible commands',
    },
  },
  {
    name: 'MenubarCheckboxItem / MenubarRadioGroup / MenubarRadioItem',
    use: {
      ja: '入り切りする設定と、いくつかから 1 つを選ぶ設定',
      en: 'An on/off setting, and a choice of one among several',
    },
  },
  {
    name: 'MenubarSub / MenubarSubTrigger / MenubarSubContent',
    use: {
      ja: '入れ子のメニュー。1 段までにします',
      en: 'A nested menu. Keep it to one level',
    },
  },
  {
    name: 'MenubarGroup / MenubarLabel / MenubarSeparator / MenubarShortcut',
    use: {
      ja: 'まとまりと見出し、区切り線、ショートカットの表示。MenubarLabel は MenubarGroup の中に置きます',
      en: 'A group and its heading, a dividing line, and shortcut text. Put MenubarLabel inside a MenubarGroup',
    },
  },
]

const WORDING: Text[] = [
  {
    ja: '帯の名前は 1 語の名詞にします(「ファイル」「編集」「表示」)。',
    en: 'Names on the bar are single nouns (“File”, “Edit”, “View”).',
  },
  {
    ja: '項目は動詞で書き、続けて入力が要る項目には「…」を付けます(「開く…」)。',
    en: 'Items are verbs. Add “…” to an item that asks for more input before it runs (“Open…”).',
  },
]

const A11Y: Text[] = [
  {
    ja: '帯は Tab で 1 回だけ止まり、左右の矢印キーで名前を移ります。端から反対の端へ回ります。',
    en: 'The bar takes one Tab stop, and the left and right arrow keys move between names, wrapping at the ends.',
  },
  {
    ja: '下の矢印キー、Enter か Space でメニューを開き、上下の矢印キーで項目を移って Enter で選びます。Esc で閉じると、フォーカスは帯の名前に戻ります。',
    en: 'The down arrow key, Enter or Space opens a menu. The up and down arrow keys move between items and Enter chooses one. Esc closes it and focus goes back to the name on the bar.',
  },
  {
    ja: '読み上げには、帯が menubar、名前と項目が menuitem として伝わります。',
    en: 'Screen readers hear the bar as a menubar, and the names and items as menuitem.',
  },
  {
    ja: '電話の幅では名前が 3〜4 個までしか並びません。それより多いなら別の形にします。',
    en: 'A phone fits only three or four names. With more, use a different pattern.',
  },
]

const CODE = `import {
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarSeparator,
  MenubarShortcut,
  MenubarTrigger,
} from '@/components/ui/menubar'

<Menubar aria-label="Editor">
  <MenubarMenu>
    <MenubarTrigger>File</MenubarTrigger>
    <MenubarContent>
      <MenubarItem onClick={createFile}>
        New file
        <MenubarShortcut>⌘N</MenubarShortcut>
      </MenubarItem>
      <MenubarSeparator />
      <MenubarItem onClick={print}>Print…</MenubarItem>
    </MenubarContent>
  </MenubarMenu>
</Menubar>`

export function MenubarGuide() {
  const t = useT()
  return (
    <DocPage
      title={{ ja: 'メニューバー', en: 'Menubar' }}
      lead={{
        ja: 'デスクトップのアプリのように、横に並んだ名前からメニューを開く帯です。動きは Base UI の Menubar と Menu です。',
        en: 'A bar of names that each open a menu, like a desktop app. The behavior is Base UI’s Menubar and Menu.',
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
            caption={{
              ja: 'よく知られた並びと名前を使い、ショートカットを右に出します。',
              en: 'Use the familiar order and names, and show shortcuts on the right.',
            }}
          >
            <Menubar aria-label={t({ ja: 'エディタ', en: 'Editor' })}>
              <MenubarMenu>
                <MenubarTrigger>
                  {t({ ja: 'ファイル', en: 'File' })}
                </MenubarTrigger>
                <MenubarContent>
                  <MenubarItem>
                    {t({ ja: '新しいファイル', en: 'New file' })}
                    <MenubarShortcut>⌘N</MenubarShortcut>
                  </MenubarItem>
                  <MenubarItem>{t({ ja: '開く…', en: 'Open…' })}</MenubarItem>
                  <MenubarSeparator />
                  <MenubarItem>{t({ ja: '印刷…', en: 'Print…' })}</MenubarItem>
                </MenubarContent>
              </MenubarMenu>
              <MenubarMenu>
                <MenubarTrigger>{t({ ja: '編集', en: 'Edit' })}</MenubarTrigger>
                <MenubarContent>
                  <MenubarItem>
                    {t({ ja: '元に戻す', en: 'Undo' })}
                    <MenubarShortcut>⌘Z</MenubarShortcut>
                  </MenubarItem>
                  <MenubarItem>{t({ ja: 'やり直す', en: 'Redo' })}</MenubarItem>
                </MenubarContent>
              </MenubarMenu>
              <MenubarMenu>
                <MenubarTrigger>{t({ ja: '表示', en: 'View' })}</MenubarTrigger>
                <MenubarContent>
                  <MenubarItem>{t({ ja: '拡大', en: 'Zoom in' })}</MenubarItem>
                  <MenubarItem>{t({ ja: '縮小', en: 'Zoom out' })}</MenubarItem>
                </MenubarContent>
              </MenubarMenu>
            </Menubar>
          </Example>
          <Example
            kind="dont"
            caption={{
              ja: 'ページを移るリンクをメニューバーに入れません。NavigationMenu にします。',
              en: 'Do not put links to pages in a menubar. Use NavigationMenu.',
            }}
          >
            <Menubar aria-label={t({ ja: 'サイト', en: 'Site' })}>
              <MenubarMenu>
                <MenubarTrigger>
                  {t({ ja: '製品', en: 'Products' })}
                </MenubarTrigger>
                <MenubarContent>
                  <MenubarItem>{t({ ja: '料金', en: 'Pricing' })}</MenubarItem>
                  <MenubarItem>
                    {t({ ja: '事例', en: 'Customers' })}
                  </MenubarItem>
                </MenubarContent>
              </MenubarMenu>
              <MenubarMenu>
                <MenubarTrigger>
                  {t({ ja: '会社', en: 'Company' })}
                </MenubarTrigger>
                <MenubarContent>
                  <MenubarItem>{t({ ja: '採用', en: 'Careers' })}</MenubarItem>
                </MenubarContent>
              </MenubarMenu>
            </Menubar>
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
