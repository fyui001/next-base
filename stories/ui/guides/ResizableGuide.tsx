import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from '@/components/ui/resizable'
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
    ja: '一覧と詳細、編集とプレビューのように、2 つの面を並べて見比べ、その幅を使う人が決めたいときに使います。',
    en: 'Use resizable panels when two areas sit side by side, such as a list and its details or an editor and its preview, and people want to decide how much room each gets.',
  },
  {
    ja: '電話の幅では面を並べる余裕がありません。狭い画面では面を縦に積むか、Tabs で切り替えます。',
    en: 'A phone is too narrow for panels side by side. On narrow screens, stack the areas or switch between them with Tabs.',
  },
  {
    ja: 'ナビゲーションの開け閉めには Sidebar を使います。',
    en: 'Use Sidebar to open and close navigation.',
  },
]

const PARTS: { name: string; use: Text }[] = [
  {
    name: 'ResizablePanelGroup',
    use: {
      ja: '面を並べる入れ物。orientation に horizontal(横に並ぶ)か vertical(縦に積む)を渡します。高さか幅は親が決めます',
      en: 'The container. Pass orientation: horizontal (side by side) or vertical (stacked). Its parent sets the height or width',
    },
  },
  {
    name: 'ResizablePanel',
    use: {
      ja: '1 つの面。defaultSize・minSize・maxSize は文字列ならパーセント("30")、数ならピクセルです。collapsible で畳めます',
      en: 'One area. defaultSize, minSize and maxSize are percentages as strings ("30") and pixels as numbers. collapsible lets it fold away',
    },
  },
  {
    name: 'ResizableHandle',
    use: {
      ja: '面のあいだの境目。つまんで動かします。withHandle で、つまめることが見える取っ手を付けます。aria-label に読み上げの名前を渡します',
      en: 'The boundary between areas, dragged to resize. withHandle adds a visible grip. Pass the spoken name in aria-label',
    },
  },
]

const WORDING: Text[] = [
  {
    ja: '境目の aria-label は、何の幅を変えるのかを書きます(「フォルダの幅を変える」)。',
    en: 'The aria-label of a handle says what it resizes (“Resize folders”).',
  },
]

const A11Y: Text[] = [
  {
    ja: '境目は Tab で移れる separator です。いまの大きさが aria-valuenow(パーセント)で伝わります。',
    en: 'Each handle is a separator reached with Tab. Its current size is given in aria-valuenow, as a percentage.',
  },
  {
    ja: '横に並ぶときは左右、縦に積むときは上下の矢印キーで動きます。Home で前の面を最小に、End で最大にします。',
    en: 'The left and right arrow keys move a handle between side-by-side panels, and up and down between stacked ones. Home makes the first panel as small as allowed and End as large as allowed.',
  },
  {
    ja: '前の面が collapsible なら、Enter で畳み、もう一度 Enter で元の大きさに戻します。',
    en: 'If the first panel is collapsible, Enter folds it and Enter again brings it back to its size.',
  },
  {
    ja: '境目がいくつもあるときは、F6 で次の境目へ、Shift + F6 で前の境目へ移れます。',
    en: 'With several handles, F6 moves to the next one and Shift + F6 to the previous one.',
  },
  {
    ja: '境目の線は 1px ですが、押せる幅は線の左右に少し広げてあります。見つけにくいときは withHandle を付けます。',
    en: 'The line is 1px, and the area that responds to a press is a little wider. Add withHandle when the line is hard to find.',
  },
]

const CODE = `import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from '@/components/ui/resizable'

<ResizablePanelGroup orientation="horizontal" className="h-96 rounded-lg border">
  <ResizablePanel defaultSize="30" minSize="20" collapsible>
    <FolderList />
  </ResizablePanel>
  <ResizableHandle withHandle aria-label="Resize folders" />
  <ResizablePanel defaultSize="70">
    <MessageList />
  </ResizablePanel>
</ResizablePanelGroup>`

function Pane({ children }: { children: string }) {
  return (
    <div className="flex h-full items-center justify-center p-4 text-sm">
      {children}
    </div>
  )
}

export function ResizableGuide() {
  const t = useT()
  return (
    <DocPage
      title={{ ja: 'リサイズ', en: 'Resizable' }}
      lead={{
        ja: '並んだ面のあいだの境目を動かして、面の大きさを変える部品です。動きは react-resizable-panels です。',
        en: 'Panels whose sizes change by moving the boundary between them. The behavior is react-resizable-panels.',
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
        <div className="grid gap-6 sm:grid-cols-2">
          <ResizablePanelGroup
            orientation="horizontal"
            className="h-40 rounded-lg border"
          >
            <ResizablePanel defaultSize="50" minSize="20">
              <Pane>{t({ ja: '横に並ぶ', en: 'Side by side' })}</Pane>
            </ResizablePanel>
            <ResizableHandle
              aria-label={t({ ja: '幅を変える', en: 'Resize' })}
            />
            <ResizablePanel defaultSize="50" minSize="20">
              <Pane>{t({ ja: '線だけ', en: 'Line only' })}</Pane>
            </ResizablePanel>
          </ResizablePanelGroup>
          <ResizablePanelGroup
            orientation="vertical"
            className="h-40 rounded-lg border"
          >
            <ResizablePanel defaultSize="50" minSize="20">
              <Pane>{t({ ja: '縦に積む', en: 'Stacked' })}</Pane>
            </ResizablePanel>
            <ResizableHandle
              withHandle
              aria-label={t({ ja: '高さを変える', en: 'Resize' })}
            />
            <ResizablePanel defaultSize="50" minSize="20">
              <Pane>{t({ ja: '取っ手つき', en: 'With a grip' })}</Pane>
            </ResizablePanel>
          </ResizablePanelGroup>
        </div>
      </DocSection>

      <DocSection title={{ ja: 'よい例とよくない例', en: 'Do and don’t' }}>
        <Examples>
          <Example
            kind="do"
            caption={{
              ja: '最小の大きさを決め、面が読めないほど細くならないようにします。',
              en: 'Set a minimum size so that no panel gets too thin to read.',
            }}
            source={{
              label: 'Apple Human Interface Guidelines — Split views',
              href: 'https://developer.apple.com/design/human-interface-guidelines/split-views',
            }}
          >
            <ResizablePanelGroup
              orientation="horizontal"
              className="h-32 w-64 rounded-lg border"
            >
              <ResizablePanel defaultSize="40" minSize="30">
                <Pane>{t({ ja: 'フォルダ', en: 'Folders' })}</Pane>
              </ResizablePanel>
              <ResizableHandle
                withHandle
                aria-label={t({
                  ja: 'フォルダの幅を変える',
                  en: 'Resize folders',
                })}
              />
              <ResizablePanel defaultSize="60" minSize="30">
                <Pane>{t({ ja: 'メール', en: 'Mail' })}</Pane>
              </ResizablePanel>
            </ResizablePanelGroup>
          </Example>
          <Example
            kind="dont"
            caption={{
              ja: '狭い場所でパネルを何枚も並べると、中身が折り返したり切れたりして読みにくくなります。',
              en: 'In a narrow space, several panels wrap or cut off their content and are hard to read.',
            }}
            source={{
              label: 'Apple Human Interface Guidelines — Split views',
              href: 'https://developer.apple.com/design/human-interface-guidelines/split-views',
            }}
          >
            <ResizablePanelGroup
              orientation="horizontal"
              className="h-32 w-64 rounded-lg border"
            >
              <ResizablePanel defaultSize="25">
                <Pane>A</Pane>
              </ResizablePanel>
              <ResizableHandle aria-label="A" />
              <ResizablePanel defaultSize="25">
                <Pane>B</Pane>
              </ResizablePanel>
              <ResizableHandle aria-label="B" />
              <ResizablePanel defaultSize="25">
                <Pane>C</Pane>
              </ResizablePanel>
              <ResizableHandle aria-label="C" />
              <ResizablePanel defaultSize="25">
                <Pane>D</Pane>
              </ResizablePanel>
            </ResizablePanelGroup>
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
