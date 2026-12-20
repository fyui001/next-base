import { ThumbsUpIcon } from 'lucide-react'
import {
  Bubble,
  BubbleContent,
  BubbleGroup,
  BubbleReactions,
} from '@/components/ui/bubble'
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
    ja: '会話の発言の本文を、吹き出しの形で見せるときに使います。ふつうは Message の中に置きます。',
    en: 'Use it to show the text of a turn as a speech bubble, usually inside Message.',
  },
  {
    ja: '長い答えや、表やコードを含む答えは ghost にして、枠の無い文として出します。',
    en: 'For long answers, or answers with tables or code, use ghost so the text has no box.',
  },
  {
    ja: '押すと送れる候補は、BubbleContent を button にして出します。',
    en: 'For suggestions that can be sent with a press, render BubbleContent as a button.',
  },
]

const VARIANTS: { name: string; use: Text }[] = [
  {
    name: 'default',
    use: { ja: '自分の発言。primary の色', en: 'One’s own turn, in primary' },
  },
  {
    name: 'secondary / muted',
    use: { ja: '相手の発言', en: 'The other side’s turn' },
  },
  {
    name: 'tinted',
    use: {
      ja: 'primary を薄くした色。目立たせたい相手の発言',
      en: 'A pale primary, for a turn from the other side that should stand out',
    },
  },
  {
    name: 'outline',
    use: {
      ja: '縁だけ。押せる候補に向きます',
      en: 'Border only; suits pressable suggestions',
    },
  },
  {
    name: 'ghost',
    use: {
      ja: '枠も余白も無い文。長い答え',
      en: 'Plain text with no box or padding, for long answers',
    },
  },
  {
    name: 'destructive',
    use: {
      ja: '送れなかった、答えられなかったとき',
      en: 'When a turn failed to send or could not be answered',
    },
  },
]

const WORDING: Text[] = [
  {
    ja: '1 つの吹き出しには 1 つの話を書きます。話が変わるなら吹き出しを分け、BubbleGroup でまとめます。',
    en: 'One bubble holds one point. When the point changes, start a new bubble and group them with BubbleGroup.',
  },
  {
    ja: 'destructive の吹き出しには、何が起きたかと、次にできることを書きます(「送れませんでした。もう一度送ってください」)。',
    en: 'In a destructive bubble, say what happened and what to do next: “Not sent. Send it again.”',
  },
]

const A11Y: Text[] = [
  {
    ja: '吹き出しは役割を持たない div です。文はそのまま読まれます。',
    en: 'A bubble is a plain div; its text is read as it is.',
  },
  {
    ja: 'button にした BubbleContent は Tab で止まり、Enter か Space で押せます。キーボードで移ると輪が出ます。',
    en: 'A BubbleContent rendered as a button is reached with Tab and pressed with Enter or Space, with a ring when focused from the keyboard.',
  },
  {
    ja: 'BubbleReactions にアイコンや絵文字だけを置くときは、role="img" と aria-label で意味を言葉にします。',
    en: 'When BubbleReactions holds only icons or emoji, give it role="img" and an aria-label that says what it means.',
  },
  {
    ja: '色だけで種類を伝えません。destructive には文でも失敗を書きます。',
    en: 'Do not rely on color alone; a destructive bubble also says in words that something failed.',
  },
]

const CODE = `import { Bubble, BubbleContent } from '@/components/ui/bubble'

<Bubble align="end">
  <BubbleContent>Is the report ready?</BubbleContent>
</Bubble>

<Bubble variant="outline">
  <BubbleContent render={<button type="button" onClick={send} />}>
    Show me last month instead
  </BubbleContent>
</Bubble>`

export function BubbleGuide() {
  const t = useT()
  return (
    <DocPage
      title={{ ja: '吹き出し', en: 'Bubble' }}
      lead={{
        ja: '会話の本文を吹き出しの形で見せる部品です。shadcn の登録から入れています。',
        en: 'A component that shows the text of a conversation as speech bubbles. It comes from the shadcn registry.',
      }}
    >
      <DocSection title={{ ja: 'いつ使うか', en: 'When to use' }}>
        <Rules items={WHEN} />
      </DocSection>

      <DocSection title={{ ja: '種類', en: 'Kinds' }}>
        <DocTable
          head={[
            { ja: 'variant', en: 'variant' },
            { ja: '使いどころ', en: 'Use' },
          ]}
        >
          {VARIANTS.map((variant) => (
            <tr key={variant.name}>
              <td className="wrap-anywhere">
                <TokenName>{variant.name}</TokenName>
              </td>
              <td>{t(variant.use)}</td>
            </tr>
          ))}
        </DocTable>
        <BubbleGroup className="max-w-md pb-6">
          {(
            [
              'default',
              'secondary',
              'muted',
              'tinted',
              'outline',
              'ghost',
              'destructive',
            ] as const
          ).map((variant) => (
            <Bubble key={variant} variant={variant}>
              <BubbleContent>{variant}</BubbleContent>
            </Bubble>
          ))}
          <Bubble variant="secondary">
            <BubbleContent>
              {t({ ja: 'リアクションつき', en: 'With reactions' })}
            </BubbleContent>
            <BubbleReactions
              role="img"
              aria-label={t({ ja: 'いいね 3 件', en: 'Thumbs up, 3' })}
            >
              <ThumbsUpIcon aria-hidden className="size-3.5" />
              <span aria-hidden>3</span>
            </BubbleReactions>
          </Bubble>
        </BubbleGroup>
      </DocSection>

      <DocSection title={{ ja: 'よい例とよくない例', en: 'Do and don’t' }}>
        <Examples>
          <Example
            kind="do"
            caption={{
              ja: '長い答えは ghost にして、読みやすい幅の文にします。',
              en: 'Use ghost for long answers so they read as plain text.',
            }}
          >
            <Bubble variant="ghost" className="w-64">
              <BubbleContent>
                {t({
                  ja: '金曜にベータ版を出します。意見は 2 週間集め、次の会議で優先度を決めます。',
                  en: 'The beta ships on Friday. Feedback is collected for two weeks, and priorities are set at the next meeting.',
                })}
              </BubbleContent>
            </Bubble>
          </Example>
          <Example
            kind="dont"
            caption={{
              ja: '吹き出しの中に長い文を詰めると、狭い幅で読みにくくなります。',
              en: 'Long text packed into a bubble is hard to read in the narrow width.',
            }}
          >
            <Bubble variant="muted" className="w-64">
              <BubbleContent>
                {t({
                  ja: '金曜にベータ版を出します。意見は 2 週間集め、次の会議で優先度を決めます。担当は追って連絡します。',
                  en: 'The beta ships on Friday. Feedback is collected for two weeks, and priorities are set at the next meeting. Owners will follow.',
                })}
              </BubbleContent>
            </Bubble>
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
