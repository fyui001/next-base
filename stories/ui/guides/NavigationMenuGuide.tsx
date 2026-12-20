import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from '@/components/ui/navigation-menu'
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
    ja: '公開サイトの上の帯で、ページへのリンクを分類ごとにまとめて見せるときに使います。分類を開くと、リンクと短い説明が並びます。',
    en: 'Use a navigation menu in the top bar of a public site to group links to pages by category. Opening a category shows its links with short descriptions.',
  },
  {
    ja: 'アプリの中の画面の移動は、AppShell の横のナビゲーションで行います。',
    en: 'Inside the app, moving between screens is done with the side navigation of AppShell.',
  },
  {
    ja: '操作(保存や削除)のメニューには DropdownMenu か Menubar を使います。NavigationMenu の中身はリンクだけにします。',
    en: 'Use DropdownMenu or Menubar for commands such as save or delete. A navigation menu holds links only.',
  },
  {
    ja: '電話の幅では分類が並びきりません。狭い画面では、ボタンから Sheet でリンクの一覧を出します。',
    en: 'A phone cannot fit the categories in a row. On narrow screens, open the list of links in a Sheet from a button.',
  },
]

const PARTS: { name: string; use: Text }[] = [
  {
    name: 'NavigationMenu',
    use: {
      ja: '全体。nav 要素として描かれます。aria-label に何のナビゲーションかを渡します',
      en: 'The whole. It renders a nav element. Pass what it navigates in aria-label',
    },
  },
  {
    name: 'NavigationMenuList / NavigationMenuItem',
    use: {
      ja: '横に並ぶ項目の列と、その 1 つ',
      en: 'The row of items, and one item in it',
    },
  },
  {
    name: 'NavigationMenuTrigger',
    use: {
      ja: '分類の名前。押すと中身が開きます',
      en: 'The name of a category. Pressing it opens the content',
    },
  },
  {
    name: 'NavigationMenuContent',
    use: {
      ja: '開いたときの中身。分類を移ると、同じ枠の中で中身が入れ替わります',
      en: 'The content shown when open. Moving to another category swaps the content inside the same frame',
    },
  },
  {
    name: 'NavigationMenuLink',
    use: {
      ja: 'リンク。href を渡します。いまのページには active を付けると aria-current="page" になります',
      en: 'A link. Pass href. Set active on the current page to get aria-current="page"',
    },
  },
]

const WORDING: Text[] = [
  {
    ja: '分類の名前は短い名詞にします(「製品」「資料」)。',
    en: 'Category names are short nouns (“Products”, “Docs”).',
  },
  {
    ja: 'リンクには、移る先の名前と 1 行の説明を書きます。説明は、名前だけでは分からないことに使います。',
    en: 'Each link has the name of its destination and a one-line description. Use the description for what the name alone does not say.',
  },
]

const A11Y: Text[] = [
  {
    ja: '列には Tab で入り、左右の矢印キーで項目を移ります。Enter、Space、下の矢印キーで分類を開きます。',
    en: 'Tab enters the row and the left and right arrow keys move between items. Enter, Space or the down arrow key opens a category.',
  },
  {
    ja: '開いたあとは Tab で中のリンクへ移れます。Esc で閉じると、フォーカスは分類の名前に戻ります。',
    en: 'Once open, Tab moves into the links. Esc closes it and focus goes back to the category name.',
  },
  {
    ja: '分類の名前は、開いているかどうかを aria-expanded で伝えます。',
    en: 'Category names report whether they are open with aria-expanded.',
  },
]

const CODE = `import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from '@/components/ui/navigation-menu'

<NavigationMenu aria-label="Main">
  <NavigationMenuList>
    <NavigationMenuItem>
      <NavigationMenuTrigger>Products</NavigationMenuTrigger>
      <NavigationMenuContent>
        <ul className="grid w-72 gap-1 sm:w-96 sm:grid-cols-2">
          <li>
            <NavigationMenuLink href="/analytics">Analytics</NavigationMenuLink>
          </li>
        </ul>
      </NavigationMenuContent>
    </NavigationMenuItem>
    <NavigationMenuItem>
      <NavigationMenuLink href="/pricing" active={pathname === '/pricing'}>
        Pricing
      </NavigationMenuLink>
    </NavigationMenuItem>
  </NavigationMenuList>
</NavigationMenu>`

function Links({ items }: { items: { title: string; text?: string }[] }) {
  return (
    <ul className="grid w-64 gap-1">
      {items.map((item) => (
        <li key={item.title}>
          <NavigationMenuLink href="#" className="flex-col items-start gap-1">
            <span className="font-medium">{item.title}</span>
            {item.text && (
              <span className="text-muted-foreground">{item.text}</span>
            )}
          </NavigationMenuLink>
        </li>
      ))}
    </ul>
  )
}

export function NavigationMenuGuide() {
  const t = useT()
  return (
    <DocPage
      title={{ ja: 'ナビゲーションメニュー', en: 'Navigation menu' }}
      lead={{
        ja: 'サイトの上の帯で、分類を開くとページへのリンクが並ぶメニューです。動きは Base UI の NavigationMenu です。',
        en: 'A menu in the top bar of a site whose categories open into links to pages. The behavior is Base UI’s NavigationMenu.',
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
              ja: 'リンクに 1 行の説明を添え、いまのページに印を付けます。',
              en: 'Add a one-line description to each link and mark the current page.',
            }}
          >
            <NavigationMenu aria-label={t({ ja: 'サイト', en: 'Site' })}>
              <NavigationMenuList>
                <NavigationMenuItem>
                  <NavigationMenuTrigger>
                    {t({ ja: '製品', en: 'Products' })}
                  </NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <Links
                      items={[
                        {
                          title: t({ ja: '分析', en: 'Analytics' }),
                          text: t({
                            ja: '使われ方を数字で見る',
                            en: 'See how people use your product',
                          }),
                        },
                        {
                          title: t({ ja: '請求', en: 'Billing' }),
                          text: t({
                            ja: '請求書を送り、支払いを受ける',
                            en: 'Send invoices and take payments',
                          }),
                        },
                      ]}
                    />
                  </NavigationMenuContent>
                </NavigationMenuItem>
                <NavigationMenuItem>
                  <NavigationMenuLink href="#" active>
                    {t({ ja: '料金', en: 'Pricing' })}
                  </NavigationMenuLink>
                </NavigationMenuItem>
              </NavigationMenuList>
            </NavigationMenu>
          </Example>
          <Example
            kind="dont"
            caption={{
              ja: 'リンクが 1 つしか無い分類は開く意味がありません。そのままリンクにします。',
              en: 'A category with a single link is not worth opening. Make it a plain link.',
            }}
          >
            <NavigationMenu aria-label={t({ ja: 'サイト', en: 'Site' })}>
              <NavigationMenuList>
                <NavigationMenuItem>
                  <NavigationMenuTrigger>
                    {t({ ja: '料金', en: 'Pricing' })}
                  </NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <Links
                      items={[{ title: t({ ja: '料金', en: 'Pricing' }) }]}
                    />
                  </NavigationMenuContent>
                </NavigationMenuItem>
              </NavigationMenuList>
            </NavigationMenu>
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
