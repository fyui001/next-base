import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from '@/components/ui/hover-card'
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
    ja: 'リンクの先にあるものを、移る前にちらっと見せるときに使います(人の名前から、その人の紹介)。',
    en: 'Use a hover card to give a glimpse of what a link leads to before following it, such as a short profile behind a person’s name.',
  },
  {
    ja: 'カードの中身は、リンクの先でも必ず見られるようにします。指で触る画面や読み上げでは、カードは出ません。',
    en: 'Everything in the card must also be on the page the link opens. The card does not appear on touch screens or to screen readers.',
  },
  {
    ja: 'ボタンやリンクを中に置くなら Popover を使います。カードの中には移れません。',
    en: 'Use Popover when the content holds buttons or links. The card cannot be entered.',
  },
  {
    ja: 'アイコンの名前のような 1 行の説明なら Tooltip を使います。',
    en: 'Use Tooltip for a one-line hint such as the name of an icon.',
  },
]

const PARTS: { name: string; use: Text }[] = [
  {
    name: 'HoverCard',
    use: {
      ja: '全体。open と onOpenChange で開閉を外から決めることもできます',
      en: 'The whole. open and onOpenChange can control it from outside',
    },
  },
  {
    name: 'HoverCardTrigger',
    use: {
      ja: 'カードを出すリンク。href を渡します。a 要素として描かれます。delay(開くまで、初めは 600ms)と closeDelay(閉じるまで、初めは 300ms)を受けます',
      en: 'The link that shows the card. Pass href. It renders an a element. Takes delay (before opening, 600ms by default) and closeDelay (before closing, 300ms by default)',
    },
  },
  {
    name: 'HoverCardContent',
    use: {
      ja: 'カード。side(初めは bottom)と align で出る位置を決めます。幅は 18rem です',
      en: 'The card. side (bottom by default) and align place it. It is 18rem wide',
    },
  },
]

const WORDING: Text[] = [
  {
    ja: 'カードには、移る前に知りたいことだけを 2〜3 行で書きます。',
    en: 'Write only what people want to know before they go, in two or three lines.',
  },
  {
    ja: 'リンクの文字はリンク先の名前にします(「詳しく」ではなく「佐藤 花」)。',
    en: 'The link text is the name of the destination (“Hana Sato”, not “More”).',
  },
]

const A11Y: Text[] = [
  {
    ja: 'Tab でリンクに移ると、マウスを載せたときと同じように少し待ってカードが出ます。Esc で閉じ、フォーカスはリンクに残ります。',
    en: 'Tabbing to the link shows the card after the same short wait as hovering. Esc closes it and focus stays on the link.',
  },
  {
    ja: 'カードは読み上げに伝わらず、Tab でも中に入れません。読み上げで伝わるのはリンクだけです。',
    en: 'The card is not announced and Tab does not enter it. Screen readers only get the link.',
  },
]

const CODE = `import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from '@/components/ui/hover-card'

<HoverCard>
  <HoverCardTrigger href="/people/hana-sato">Hana Sato</HoverCardTrigger>
  <HoverCardContent>
    <p className="font-medium">Hana Sato</p>
    <p className="text-muted-foreground">Design lead</p>
  </HoverCardContent>
</HoverCard>`

export function HoverCardGuide() {
  const t = useT()
  const name = t({ ja: '佐藤 花', en: 'Hana Sato' })
  const role = t({
    ja: 'デザインの担当。2024 年 3 月から。',
    en: 'Design lead. Joined in March 2024.',
  })
  return (
    <DocPage
      title={{ ja: 'ホバーカード', en: 'Hover card' }}
      lead={{
        ja: 'リンクにマウスを載せるかフォーカスすると、リンク先の要約を出すカードです。動きは Base UI の PreviewCard です。',
        en: 'A card that summarizes where a link leads when the link is hovered or focused. The behavior is Base UI’s PreviewCard.',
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
              label: 'Base UI — Preview Card',
              href: 'https://base-ui.com/react/components/preview-card',
            }}
            caption={{
              ja: '人の名前のリンクに、その人の短い紹介を出します。紹介はリンク先のページにもあります。',
              en: 'Show a short profile on a person’s name. The profile page has the same facts.',
            }}
          >
            <HoverCard>
              <HoverCardTrigger
                href="#"
                className="text-sm font-medium underline underline-offset-4"
              >
                {name}
              </HoverCardTrigger>
              <HoverCardContent>
                <div className="flex gap-3">
                  <Avatar>
                    <AvatarFallback>HS</AvatarFallback>
                  </Avatar>
                  <div className="flex flex-col gap-1">
                    <p className="font-medium">{name}</p>
                    <p className="text-muted-foreground">{role}</p>
                  </div>
                </div>
              </HoverCardContent>
            </HoverCard>
          </Example>
          <Example
            kind="dont"
            source={{
              label: 'Base UI — Preview Card',
              href: 'https://base-ui.com/react/components/preview-card',
            }}
            caption={{
              ja: 'カードにボタンを置いても、キーボードでは押せません。Popover にします。',
              en: 'A button in the card cannot be reached with the keyboard. Use Popover.',
            }}
          >
            <HoverCard>
              <HoverCardTrigger
                href="#"
                className="text-sm font-medium underline underline-offset-4"
              >
                {name}
              </HoverCardTrigger>
              <HoverCardContent>
                <div className="flex flex-col gap-3">
                  <p className="font-medium">{name}</p>
                  <Button size="sm">
                    {t({ ja: 'フォローする', en: 'Follow' })}
                  </Button>
                </div>
              </HoverCardContent>
            </HoverCard>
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
