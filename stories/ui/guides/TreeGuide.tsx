import { FileIcon, FolderIcon } from 'lucide-react'
import { Tree, type TreeNode } from '@/components/ui/tree'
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
    ja: 'フォルダーと書類、部署と課のように、入れ子になったものの中から 1 つを選ぶときに使います。',
    en: 'Use it to pick one item from nested things, such as folders and files or departments and teams.',
  },
  {
    ja: '入れ子が 1 段だけなら、見出し付きの一覧か Accordion のほうが分かりやすくなります。',
    en: 'With only one level of nesting, a list with headings or an Accordion is easier to follow.',
  },
  {
    ja: 'サイトの道筋を見せるなら Breadcrumb、画面の行き先なら Sidebar を使います。',
    en: 'To show where a page sits in a site, use Breadcrumb; for moving between screens, use Sidebar.',
  },
]

const PROPS: { name: string; use: Text }[] = [
  {
    name: 'data',
    use: {
      ja: '入れ子の配列。{ id, label, icon?, children? }。id は木の中で重ならないものにします',
      en: 'Nested nodes: { id, label, icon?, children? }. Each id must be unique in the tree',
    },
  },
  {
    name: 'expanded / onExpandedChange',
    use: {
      ja: '開いている枝の id の配列。defaultExpanded でも始められます',
      en: 'The ids of open branches. defaultExpanded also works',
    },
  },
  {
    name: 'selected / onSelectedChange',
    use: {
      ja: '選んでいる 1 つの id。defaultSelected でも始められます',
      en: 'The id of the one selected node. defaultSelected also works',
    },
  },
  {
    name: 'aria-label',
    use: {
      ja: '木の全体の名前',
      en: 'The name of the whole tree',
    },
  },
]

const KEYS: { name: string; use: Text }[] = [
  {
    name: '↑ / ↓',
    use: {
      ja: '見えている前と次の項目へ移ります',
      en: 'Move to the previous or next visible item',
    },
  },
  {
    name: '→',
    use: {
      ja: '閉じた枝を開きます。開いていれば最初の子へ移ります',
      en: 'Open a closed branch; on an open one, move to its first child',
    },
  },
  {
    name: '←',
    use: {
      ja: '開いた枝を閉じます。閉じていれば親へ移ります',
      en: 'Close an open branch; otherwise move to the parent',
    },
  },
  {
    name: 'Home / End',
    use: {
      ja: '最初と最後の見えている項目へ移ります',
      en: 'Move to the first or last visible item',
    },
  },
  {
    name: 'Enter / Space',
    use: {
      ja: 'その項目を選びます',
      en: 'Select the item',
    },
  },
]

const STATES: { name: string; look: Text }[] = [
  {
    name: 'aria-selected',
    look: {
      ja: '行が accent の背景になり、字が太くなります',
      en: 'The row takes the accent background and bolder text',
    },
  },
  {
    name: 'focus-visible',
    look: {
      ja: 'キーボードで移った行に輪が出ます',
      en: 'The row reached with the keyboard gets a ring',
    },
  },
  {
    name: 'aria-expanded',
    look: {
      ja: '開いた枝は矢印が下を向き、子が線の内側に並びます',
      en: 'An open branch points its chevron down and lists its children inside a guide line',
    },
  },
]

const WORDING: Text[] = [
  {
    ja: '項目の名前は短くします。長い名前は途中で切れます。',
    en: 'Keep item names short; long names are cut off.',
  },
  {
    ja: '木の全体の名前には、並んでいるものを書きます(「ファイル」「部署」)。',
    en: 'Name the tree after what it holds: “Files”, “Departments”.',
  },
]

const A11Y: Text[] = [
  {
    ja: 'tree、treeitem、group の役割と、aria-level、aria-expanded、aria-selected を付けています。何段目の何番目かが読み上げで伝わります。',
    en: 'It uses the tree, treeitem and group roles with aria-level, aria-expanded and aria-selected, so the level and position are announced.',
  },
  {
    ja: 'Tab で止まるのは木の中の 1 か所だけです。選んでいる項目があればそこ、無ければ最初の項目に止まり、中は矢印キーで動きます。',
    en: 'Tab stops at one place in the tree: the selected item if there is one, otherwise the first item. Inside, the arrow keys move.',
  },
  {
    ja: '各項目の名前は自分の行の文字だけで、開いた子の名前は混ざりません。',
    en: 'Each item is named by its own row only; the names of open children are not mixed in.',
  },
  {
    ja: 'アイコンは飾りとして読み上げから外しています。違いを伝えるのは名前の側です。',
    en: 'Icons are decoration and hidden from screen readers; the names carry the meaning.',
  },
]

const CODE = `import { Tree } from '@/components/ui/tree'

<Tree
  aria-label="Files"
  data={[
    { id: 'app', label: 'app', children: [{ id: 'page', label: 'page.tsx' }] },
    { id: 'readme', label: 'README.md' },
  ]}
  expanded={expanded}
  onExpandedChange={setExpanded}
  selected={selected}
  onSelectedChange={setSelected}
/>`

export function TreeGuide() {
  const t = useT()
  const files: TreeNode[] = [
    {
      id: 'docs',
      label: t({ ja: '書類', en: 'Documents' }),
      icon: <FolderIcon />,
      children: [
        {
          id: 'invoices',
          label: t({ ja: '請求書', en: 'Invoices' }),
          icon: <FolderIcon />,
          children: [
            { id: 'dec', label: '2026-12.pdf', icon: <FileIcon /> },
            { id: 'nov', label: '2026-11.pdf', icon: <FileIcon /> },
          ],
        },
        {
          id: 'notes',
          label: t({ ja: 'メモ.txt', en: 'notes.txt' }),
          icon: <FileIcon />,
        },
      ],
    },
    {
      id: 'photos',
      label: t({ ja: '写真', en: 'Photos' }),
      icon: <FolderIcon />,
      children: [{ id: 'trip', label: 'trip.jpg', icon: <FileIcon /> }],
    },
  ]
  const teams: TreeNode[] = [
    {
      id: 'sales',
      label: t({ ja: '営業部', en: 'Sales' }),
      children: [
        { id: 'east', label: t({ ja: '東日本課', en: 'East' }) },
        { id: 'west', label: t({ ja: '西日本課', en: 'West' }) },
      ],
    },
    { id: 'support', label: t({ ja: 'サポート部', en: 'Support' }) },
  ]
  return (
    <DocPage
      title={{ ja: 'ツリー', en: 'Tree' }}
      lead={{
        ja: '入れ子になったものを、枝を開け閉めしながらたどって 1 つ選ぶ部品です。部品も動きも next-base が書いています。',
        en: 'A component for walking nested items by opening and closing branches and selecting one. next-base writes both the behavior and the look.',
      }}
    >
      <DocSection title={{ ja: 'いつ使うか', en: 'When to use' }}>
        <Rules items={WHEN} />
      </DocSection>

      <DocSection title={{ ja: '指定', en: 'Props' }}>
        <DocTable
          head={[
            { ja: '名前', en: 'Name' },
            { ja: '役目', en: 'Role' },
          ]}
        >
          {PROPS.map((prop) => (
            <tr key={prop.name}>
              <td>
                <TokenName>{prop.name}</TokenName>
              </td>
              <td>{t(prop.use)}</td>
            </tr>
          ))}
        </DocTable>
      </DocSection>

      <DocSection title={{ ja: '種類', en: 'Kinds' }}>
        <div className="grid gap-8 sm:grid-cols-2">
          <Tree
            aria-label={t({ ja: 'アイコン付き', en: 'With icons' })}
            data={files}
            defaultExpanded={['docs', 'invoices']}
            defaultSelected="dec"
          />
          <Tree
            aria-label={t({ ja: 'アイコン無し', en: 'Without icons' })}
            data={teams}
            defaultExpanded={['sales']}
          />
        </div>
      </DocSection>

      <DocSection title={{ ja: 'キー操作', en: 'Keys' }}>
        <DocTable
          head={[
            { ja: 'キー', en: 'Key' },
            { ja: '動き', en: 'Action' },
          ]}
        >
          {KEYS.map((key) => (
            <tr key={key.name}>
              <td>
                <TokenName>{key.name}</TokenName>
              </td>
              <td>{t(key.use)}</td>
            </tr>
          ))}
        </DocTable>
      </DocSection>

      <DocSection title={{ ja: '状態', en: 'States' }}>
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
              ja: '選んだ項目までの枝を開いた状態で見せます。',
              en: 'Show the branches open down to the selected item.',
            }}
          >
            <Tree
              aria-label={t({ ja: 'ファイル', en: 'Files' })}
              data={files}
              defaultExpanded={['docs', 'invoices']}
              defaultSelected="nov"
              className="w-56"
            />
          </Example>
          <Example
            kind="dont"
            caption={{
              ja: '入れ子が無いものを木にしても、矢印が無い行が並ぶだけです。一覧で足ります。',
              en: 'A tree of flat items is just rows without chevrons; a list is enough.',
            }}
          >
            <Tree
              aria-label={t({ ja: '色', en: 'Colors' })}
              data={[
                { id: 'red', label: t({ ja: '赤', en: 'Red' }) },
                { id: 'green', label: t({ ja: '緑', en: 'Green' }) },
                { id: 'blue', label: t({ ja: '青', en: 'Blue' }) },
              ]}
              className="w-56"
            />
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
