import { Bubble, BubbleContent } from '@/components/ui/bubble'
import { Message, MessageContent } from '@/components/ui/message'
import {
  MessageScroller,
  MessageScrollerButton,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerProvider,
  MessageScrollerViewport,
} from '@/components/ui/message-scroller'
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
    ja: '会話のように、下へ下へと発言が増えていく一覧に使います。開いたときに最後の発言が見え、新しい発言が来ると下へついていきます。',
    en: 'Use it for a list that grows downwards, such as a conversation. It opens at the latest turn and follows new turns as they arrive.',
  },
  {
    ja: 'ふつうの長い一覧や本文には ScrollArea を使います。',
    en: 'For ordinary long lists or text, use ScrollArea.',
  },
]

const PARTS: { name: string; use: Text }[] = [
  {
    name: 'MessageScrollerProvider',
    use: {
      ja: '設定の入れ物。defaultScrollPosition(start、end、last-anchor)、autoScroll などを受けます',
      en: 'Holds the settings: defaultScrollPosition (start, end, last-anchor), autoScroll and more',
    },
  },
  {
    name: 'MessageScroller',
    use: {
      ja: '外枠。親の高さいっぱいに広がります',
      en: 'The outer frame. Fills the height of its parent',
    },
  },
  {
    name: 'MessageScrollerViewport',
    use: {
      ja: 'スクロールする領域(region)。aria-label で名前を替えます(既定は Messages)',
      en: 'The scrolling region. aria-label replaces its name (Messages by default)',
    },
  },
  {
    name: 'MessageScrollerContent',
    use: {
      ja: '発言の並び。log の役割を持ち、増えた発言が読み上げられます',
      en: 'The list of turns, with the log role, so new turns are announced',
    },
  },
  {
    name: 'MessageScrollerItem',
    use: {
      ja: '1 つの発言。scrollAnchor を付けると、開いたときにそこへ合わせられます',
      en: 'One turn. scrollAnchor marks where the view can settle when it opens',
    },
  },
  {
    name: 'MessageScrollerButton',
    use: {
      ja: '端へ戻るボタン。端から離れたときだけ出ます。label で読み上げ名を替えます(既定は Scroll to end と Scroll to start)',
      en: 'A button back to the end. It shows only when away from that end. label replaces its spoken name (Scroll to end and Scroll to start by default)',
    },
  },
]

const WORDING: Text[] = [
  {
    ja: '領域の名前は、何の会話かが分かるようにします(「サポートとの会話」)。',
    en: 'Name the region after the conversation: “Chat with support”.',
  },
  {
    ja: 'ボタンの読み上げ名は label で画面の言葉にします(「いちばん下へ」)。',
    en: 'Put the button’s spoken name in the screen’s language with label.',
  },
]

const A11Y: Text[] = [
  {
    ja: '領域は Tab で止まるので、矢印キーや Page Up / Page Down でスクロールできます。',
    en: 'The region is reachable with Tab, so the arrow keys and Page Up / Page Down scroll it.',
  },
  {
    ja: '発言の並びは role="log" と aria-relevant="additions" を持ち、足された発言だけが読み上げられます。',
    en: 'The list has role="log" and aria-relevant="additions", so only added turns are announced.',
  },
  {
    ja: '端へ戻るボタンは Tab で移れて、Enter で端へ動きます。',
    en: 'The button is reachable with Tab, and Enter moves to the end.',
  },
]

const CODE = `import {
  MessageScroller,
  MessageScrollerButton,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerProvider,
  MessageScrollerViewport,
} from '@/components/ui/message-scroller'

<div className="h-dvh">
  <MessageScrollerProvider>
    <MessageScroller>
      <MessageScrollerViewport aria-label="Chat with support">
        <MessageScrollerContent>
          {messages.map((message) => (
            <MessageScrollerItem key={message.id} messageId={message.id}>
              …
            </MessageScrollerItem>
          ))}
        </MessageScrollerContent>
      </MessageScrollerViewport>
      <MessageScrollerButton label="Scroll to end" />
    </MessageScroller>
  </MessageScrollerProvider>
</div>`

export function MessageScrollerGuide() {
  const t = useT()
  const turns = [
    t({ ja: '注文の状況を知りたいです', en: 'Where is my order?' }),
    t({
      ja: '昨日発送しました。明日届く予定です。',
      en: 'It shipped yesterday and should arrive tomorrow.',
    }),
    t({ ja: '置き配にできますか', en: 'Can it be left at the door?' }),
    t({
      ja: 'できます。配達の方に伝えておきます。',
      en: 'Yes. I will tell the driver.',
    }),
    t({ ja: 'ありがとうございます', en: 'Thank you' }),
    t({
      ja: 'ほかに何かあれば、いつでもどうぞ。',
      en: 'Let me know if there is anything else.',
    }),
  ]
  return (
    <DocPage
      title={{ ja: 'メッセージの領域', en: 'Message scroller' }}
      lead={{
        ja: '会話の発言を並べてスクロールさせ、最後の発言についていく領域です。shadcn の登録から入れています。',
        en: 'A scrolling region for conversation turns that keeps up with the latest one. It comes from the shadcn registry.',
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
              <td className="wrap-anywhere">
                <TokenName>{part.name}</TokenName>
              </td>
              <td>{t(part.use)}</td>
            </tr>
          ))}
        </DocTable>
      </DocSection>

      <DocSection title={{ ja: '種類', en: 'Kinds' }}>
        <div className="h-72 max-w-xl rounded-2xl border">
          <MessageScrollerProvider>
            <MessageScroller>
              <MessageScrollerViewport
                aria-label={t({
                  ja: 'サポートとの会話',
                  en: 'Chat with support',
                })}
              >
                <MessageScrollerContent className="gap-4 p-4">
                  {turns.map((text, index) => (
                    <MessageScrollerItem key={text}>
                      <Message align={index % 2 === 0 ? 'end' : 'start'}>
                        <MessageContent>
                          <Bubble
                            variant={index % 2 === 0 ? 'default' : 'muted'}
                          >
                            <BubbleContent>{text}</BubbleContent>
                          </Bubble>
                        </MessageContent>
                      </Message>
                    </MessageScrollerItem>
                  ))}
                </MessageScrollerContent>
              </MessageScrollerViewport>
              <MessageScrollerButton
                label={t({ ja: 'いちばん下へ', en: 'Scroll to end' })}
              />
            </MessageScroller>
          </MessageScrollerProvider>
        </div>
      </DocSection>

      <DocSection title={{ ja: 'よい例とよくない例', en: 'Do and don’t' }}>
        <Examples>
          <Example
            kind="do"
            caption={{
              ja: 'MessageScroller は親いっぱいに広がるので、高さを決めた親の中に置きます。',
              en: 'MessageScroller fills its parent, so place it in a parent with a set height.',
            }}
            source={{
              label: 'shadcn/ui — Message Scroller',
              href: 'https://ui.shadcn.com/docs/components/base/message-scroller',
            }}
          >
            <div className="h-40 w-64 rounded-2xl border">
              <MessageScrollerProvider>
                <MessageScroller>
                  <MessageScrollerViewport
                    aria-label={t({ ja: 'よい例の会話', en: 'Example chat' })}
                  >
                    <MessageScrollerContent className="gap-3 p-3">
                      {turns.map((text) => (
                        <MessageScrollerItem key={text}>
                          <Bubble variant="muted">
                            <BubbleContent>{text}</BubbleContent>
                          </Bubble>
                        </MessageScrollerItem>
                      ))}
                    </MessageScrollerContent>
                  </MessageScrollerViewport>
                </MessageScroller>
              </MessageScrollerProvider>
            </div>
          </Example>
          <Example
            kind="dont"
            caption={{
              ja: 'ふつうのスクロールの箱だと最初の発言から始まり、新しい発言を自分で探すことになります。',
              en: 'A plain scrolling box starts at the first turn, and people have to hunt for new ones.',
            }}
            source={{
              label: 'shadcn/ui — Message Scroller',
              href: 'https://ui.shadcn.com/docs/components/base/message-scroller',
            }}
          >
            <div
              tabIndex={0}
              role="region"
              aria-label={t({ ja: 'よくない例の会話', en: 'Plain box chat' })}
              className="flex h-40 w-64 flex-col gap-3 overflow-y-auto rounded-2xl border p-3"
            >
              {turns.map((text) => (
                <Bubble key={text} variant="muted">
                  <BubbleContent>{text}</BubbleContent>
                </Bubble>
              ))}
            </div>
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
