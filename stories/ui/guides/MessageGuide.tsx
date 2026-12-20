import { CopyIcon } from 'lucide-react'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Bubble, BubbleContent } from '@/components/ui/bubble'
import { Button } from '@/components/ui/button'
import {
  Message,
  MessageAvatar,
  MessageContent,
  MessageFooter,
  MessageGroup,
  MessageHeader,
} from '@/components/ui/message'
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
    ja: '会話の画面で、1 回の発言を並べるときに使います。だれの発言かで左右に寄せます。',
    en: 'Use it on a conversation screen for each turn. Turns are placed left or right by who said them.',
  },
  {
    ja: '中身は Bubble、Attachment、CodeBlock、Questionnaire を MessageContent の中に重ねます。',
    en: 'Stack Bubble, Attachment, CodeBlock and Questionnaire inside MessageContent.',
  },
  {
    ja: 'お知らせや通知の一覧には使いません。Alert か Sonner を使います。',
    en: 'Do not use it for notices or notification lists; use Alert or Sonner.',
  },
]

const PARTS: { name: string; use: Text }[] = [
  {
    name: 'MessageGroup',
    use: {
      ja: '続けて出した発言をまとめ、間を詰めます',
      en: 'Groups consecutive turns with a tighter gap',
    },
  },
  {
    name: 'Message',
    use: {
      ja: '1 回の発言。align="end" で右に寄り、アバターの位置も入れ替わります',
      en: 'One turn. align="end" moves it to the right and swaps the side of the avatar',
    },
  },
  {
    name: 'MessageAvatar',
    use: {
      ja: '発言した人の印。下端に揃います。MessageFooter があるときは、その分だけ上に上がります',
      en: 'The speaker’s mark. It sits at the bottom, and moves up by the footer’s height when there is a MessageFooter',
    },
  },
  {
    name: 'MessageContent',
    use: {
      ja: '本文の入れ物。中の部品を縦に並べます',
      en: 'The body. Stacks its parts vertically',
    },
  },
  {
    name: 'MessageHeader / MessageFooter',
    use: {
      ja: '名前や時刻、コピーなどの操作を小さく添えます',
      en: 'Small lines for the name, the time or actions such as copy',
    },
  },
]

const WORDING: Text[] = [
  {
    ja: '見出しには名前と時刻を書き、両方あるときは「·」でつなぎます。',
    en: 'Put the name and the time in the header, joined by “·” when both are shown.',
  },
  {
    ja: '足元のボタンはアイコンだけにして、aria-label で名前を付けます(「メッセージをコピー」)。',
    en: 'Footer buttons can be icons only, named with aria-label: “Copy message”.',
  },
]

const A11Y: Text[] = [
  {
    ja: 'Message 自体は役割を持たない div です。会話全体は MessageScroller に入れると、新しい発言が log として読み上げられます。',
    en: 'Message itself is a plain div. Placed in MessageScroller, new turns are announced through its log.',
  },
  {
    ja: '左右の位置だけでだれの発言かを伝えません。見出しに名前を書くか、アバターに名前を持たせます。',
    en: 'Do not rely on the side alone to tell who spoke; name the speaker in the header or in the avatar.',
  },
  {
    ja: '足元のボタンは Tab で順に移れます。',
    en: 'Tab moves through the footer buttons in order.',
  },
]

const CODE = `import {
  Message,
  MessageAvatar,
  MessageContent,
  MessageFooter,
  MessageHeader,
} from '@/components/ui/message'
import { Bubble, BubbleContent } from '@/components/ui/bubble'

<Message align="end">
  <MessageContent>
    <Bubble>
      <BubbleContent>Can you summarise the notes?</BubbleContent>
    </Bubble>
  </MessageContent>
</Message>

<Message>
  <MessageAvatar>…</MessageAvatar>
  <MessageContent>
    <MessageHeader>Assistant · 10:24</MessageHeader>
    <Bubble variant="muted">
      <BubbleContent>…</BubbleContent>
    </Bubble>
    <MessageFooter>…</MessageFooter>
  </MessageContent>
</Message>`

export function MessageGuide() {
  const t = useT()
  return (
    <DocPage
      title={{ ja: 'メッセージ', en: 'Message' }}
      lead={{
        ja: '会話の 1 回の発言を、だれのものか分かるように並べる部品です。shadcn の登録から入れています。',
        en: 'A component that lays out one turn of a conversation so it is clear who spoke. It comes from the shadcn registry.',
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
        <MessageGroup className="max-w-xl">
          <Message align="end">
            <MessageContent>
              <Bubble>
                <BubbleContent>
                  {t({
                    ja: '会議のメモをまとめてくれますか',
                    en: 'Can you summarise the meeting notes?',
                  })}
                </BubbleContent>
              </Bubble>
            </MessageContent>
          </Message>
          <Message>
            <MessageAvatar>
              <Avatar>
                <AvatarFallback>AI</AvatarFallback>
              </Avatar>
            </MessageAvatar>
            <MessageContent>
              <MessageHeader>
                {t({ ja: 'アシスタント · 10:24', en: 'Assistant · 10:24' })}
              </MessageHeader>
              <Bubble variant="muted">
                <BubbleContent>
                  {t({
                    ja: '金曜にベータ版を出し、2 週間意見を集めることに決まりました。',
                    en: 'The team agreed to ship the beta on Friday and collect feedback for two weeks.',
                  })}
                </BubbleContent>
              </Bubble>
              <MessageFooter>
                <Button
                  variant="ghost"
                  size="icon-xs"
                  aria-label={t({
                    ja: 'メッセージをコピー',
                    en: 'Copy message',
                  })}
                >
                  <CopyIcon />
                </Button>
              </MessageFooter>
            </MessageContent>
          </Message>
        </MessageGroup>
      </DocSection>

      <DocSection title={{ ja: 'よい例とよくない例', en: 'Do and don’t' }}>
        <Examples>
          <Example
            kind="do"
            caption={{
              ja: '自分の発言は右、相手の発言は左に寄せ、色も変えます。',
              en: 'Put one’s own turns on the right and the other side’s on the left, in different colors.',
            }}
          >
            <MessageGroup className="w-64">
              <Message align="end">
                <MessageContent>
                  <Bubble>
                    <BubbleContent>
                      {t({ ja: '届いた?', en: 'Got it?' })}
                    </BubbleContent>
                  </Bubble>
                </MessageContent>
              </Message>
              <Message>
                <MessageContent>
                  <Bubble variant="muted">
                    <BubbleContent>
                      {t({ ja: '届きました', en: 'Yes, got it' })}
                    </BubbleContent>
                  </Bubble>
                </MessageContent>
              </Message>
            </MessageGroup>
          </Example>
          <Example
            kind="dont"
            caption={{
              ja: '両方を同じ側、同じ色にすると、だれの発言か分かりません。',
              en: 'With both on the same side in the same color, nobody can tell who said what.',
            }}
          >
            <MessageGroup className="w-64">
              <Message>
                <MessageContent>
                  <Bubble variant="muted">
                    <BubbleContent>
                      {t({ ja: '届いた?', en: 'Got it?' })}
                    </BubbleContent>
                  </Bubble>
                </MessageContent>
              </Message>
              <Message>
                <MessageContent>
                  <Bubble variant="muted">
                    <BubbleContent>
                      {t({ ja: '届きました', en: 'Yes, got it' })}
                    </BubbleContent>
                  </Bubble>
                </MessageContent>
              </Message>
            </MessageGroup>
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
