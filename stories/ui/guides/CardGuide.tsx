import { Button } from '@/components/ui/button'
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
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

const PARTS: { name: string; role: Text }[] = [
  {
    name: 'Card',
    role: {
      ja: '全体の入れ物。size で余白を決めます',
      en: 'The container. size sets the spacing',
    },
  },
  {
    name: 'CardHeader',
    role: {
      ja: '見出しの段。CardTitle・CardDescription・CardAction を入れます',
      en: 'The heading area. Holds CardTitle, CardDescription and CardAction',
    },
  },
  {
    name: 'CardTitle',
    role: { ja: 'カードの名前', en: 'The name of the card' },
  },
  {
    name: 'CardDescription',
    role: {
      ja: '名前を補う短い説明',
      en: 'A short description that supports the name',
    },
  },
  {
    name: 'CardAction',
    role: {
      ja: '見出しの段の右上に置く操作',
      en: 'An action placed at the top right of the heading area',
    },
  },
  {
    name: 'CardContent',
    role: { ja: '本文', en: 'The body' },
  },
  {
    name: 'CardFooter',
    role: {
      ja: 'いちばん下の段。カード全体にかかる操作を置きます',
      en: 'The bottom area. Holds actions that apply to the whole card',
    },
  },
]

const WHEN: Text[] = [
  {
    ja: '関係のある内容と操作を、1 つのまとまりとして囲むときに使います。',
    en: 'Use a card to enclose related content and actions as one group.',
  },
  {
    ja: '同じ項目を持つものを行に並べて比べるときは Table を使います。',
    en: 'Use Table when items with the same fields are listed in rows and compared.',
  },
  {
    ja: '画面の上に一時的に重ねて出すものには Dialog か Sheet を使います。',
    en: 'Use Dialog or Sheet for things that appear over the screen for a while.',
  },
  {
    ja: 'カードの中にカードを入れません。中を分けたいときは余白か Separator を使います。',
    en: 'Do not put a card inside a card. Divide the inside with spacing or a Separator.',
  },
]

const LAYOUT: Text[] = [
  {
    ja: 'size="sm" にすると、カードの中の余白が 1 段小さくなります。',
    en: 'size="sm" makes the spacing inside the card one step smaller.',
  },
  {
    ja: 'CardAction は CardHeader の中に置きます。見出しの右上に並びます。',
    en: 'Put CardAction inside CardHeader. It sits at the top right of the heading.',
  },
  {
    ja: 'CardHeader に border-b、CardFooter に border-t を付けると、線と中身のあいだに余白が入ります。',
    en: 'Adding border-b to CardHeader or border-t to CardFooter also adds space between the line and the content.',
  },
  {
    ja: 'Card の最初の子を img にすると、上の余白がなくなり、画像がカードの上の端まで広がります。',
    en: 'When the first child of Card is an img, the top padding is removed and the picture reaches the top edge.',
  },
]

const WORDING: Text[] = [
  {
    ja: 'CardTitle は、中身を表す名詞で短く書きます。句点は付けません。',
    en: 'Write CardTitle as a short noun phrase that names the content. No full stop.',
  },
  {
    ja: 'CardDescription は 1 文にします。',
    en: 'Keep CardDescription to one sentence.',
  },
  {
    ja: 'CardFooter のボタンの言葉は Button の決まりに従います。',
    en: 'Buttons in CardFooter follow the wording rules for Button.',
  },
]

const A11Y: Text[] = [
  {
    ja: 'Card とその部品はどれも div で、役割を持ちません。',
    en: 'Card and all its parts are divs with no role.',
  },
  {
    ja: 'CardTitle も div で、見出しの要素ではありません。見出しとして読ませたいときは、CardTitle の中に h2 や h3 を置きます。',
    en: 'CardTitle is also a div, not a heading element. To have it read as a heading, put an h2 or h3 inside CardTitle.',
  },
  {
    ja: '中のボタンやリンクは、書いた順に Tab で移ります。',
    en: 'Buttons and links inside are reached with Tab in the order they are written.',
  },
]

const CODE = `import { Button } from '@/components/ui/button'
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'

<Card>
  <CardHeader>
    <CardTitle>
      <h2>Notifications</h2>
    </CardTitle>
    <CardDescription>Choose what you are told about.</CardDescription>
    <CardAction>
      <Button variant="ghost" size="sm">
        Edit
      </Button>
    </CardAction>
  </CardHeader>
  <CardContent>…</CardContent>
  <CardFooter className="justify-end gap-2">
    <Button variant="outline">Cancel</Button>
    <Button>Save</Button>
  </CardFooter>
</Card>

<Card size="sm">…</Card>`

export function CardGuide() {
  const t = useT()
  return (
    <DocPage
      title={{ ja: 'カード', en: 'Card' }}
      lead={{
        ja: '関係のある内容と操作を、1 つのまとまりとして囲む部品です。',
        en: 'A container that encloses related content and actions as one group.',
      }}
    >
      <DocSection title={{ ja: 'いつ使うか', en: 'When to use' }}>
        <Rules items={WHEN} />
      </DocSection>

      <DocSection title={{ ja: '部品', en: 'Parts' }}>
        <DocTable
          head={[
            { ja: '部品', en: 'Part' },
            { ja: '役割', en: 'Role' },
          ]}
        >
          {PARTS.map((item) => (
            <tr key={item.name}>
              <td>
                <TokenName>{item.name}</TokenName>
              </td>
              <td>{t(item.role)}</td>
            </tr>
          ))}
        </DocTable>
      </DocSection>

      <DocSection
        title={{ ja: '大きさ', en: 'Size' }}
        lead={{
          ja: 'size は default と sm の 2 つです。',
          en: 'size is either default or sm.',
        }}
      >
        <div className="grid items-start gap-4 sm:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>default</CardTitle>
              <CardDescription>
                {t({
                  ja: 'ふつうの余白です。',
                  en: 'The ordinary spacing.',
                })}
              </CardDescription>
              <CardAction>
                <Button variant="ghost" size="sm">
                  {t({ ja: '編集', en: 'Edit' })}
                </Button>
              </CardAction>
            </CardHeader>
            <CardContent>
              {t({
                ja: '画面の主な内容を囲むときに使います。',
                en: 'Use it to enclose the main content of a screen.',
              })}
            </CardContent>
          </Card>
          <Card size="sm">
            <CardHeader>
              <CardTitle>sm</CardTitle>
              <CardDescription>
                {t({
                  ja: '余白が 1 段小さくなります。',
                  en: 'The spacing is one step smaller.',
                })}
              </CardDescription>
              <CardAction>
                <Button variant="ghost" size="sm">
                  {t({ ja: '変更', en: 'Change' })}
                </Button>
              </CardAction>
            </CardHeader>
            <CardContent>
              {t({
                ja: 'いくつも並べるときや、狭い場所で使います。',
                en: 'Use it when several sit side by side, or in narrow places.',
              })}
            </CardContent>
          </Card>
        </div>
        <Rules items={LAYOUT} />
      </DocSection>

      <DocSection title={{ ja: 'よい例とよくない例', en: 'Do and don’t' }}>
        <Examples>
          <Example
            kind="do"
            caption={{
              ja: '主な操作は 1 つにして、CardFooter に置きます。',
              en: 'One primary action, placed in CardFooter.',
            }}
          >
            <Card size="sm" className="w-full">
              <CardHeader>
                <CardTitle>{t({ ja: '通知', en: 'Notifications' })}</CardTitle>
                <CardDescription>
                  {t({
                    ja: '受け取る知らせを選びます。',
                    en: 'Choose what you are told about.',
                  })}
                </CardDescription>
              </CardHeader>
              <CardFooter className="justify-end gap-2">
                <Button variant="outline" size="sm">
                  {t({ ja: 'キャンセル', en: 'Cancel' })}
                </Button>
                <Button size="sm">{t({ ja: '保存', en: 'Save' })}</Button>
              </CardFooter>
            </Card>
          </Example>
          <Example
            kind="dont"
            caption={{
              ja: '主な操作をいくつも置くと、どれを押せばよいか分かりません。',
              en: 'Several primary actions hide which one to press.',
            }}
          >
            <Card size="sm" className="w-full">
              <CardHeader>
                <CardTitle>{t({ ja: '請求', en: 'Billing' })}</CardTitle>
                <CardDescription>
                  {t({
                    ja: '支払いの方法を決めます。',
                    en: 'Decide how you pay.',
                  })}
                </CardDescription>
              </CardHeader>
              <CardFooter className="flex-wrap justify-end gap-2">
                <Button size="sm">{t({ ja: '確認', en: 'Review' })}</Button>
                <Button size="sm">{t({ ja: '適用', en: 'Apply' })}</Button>
                <Button size="sm">{t({ ja: '更新', en: 'Update' })}</Button>
              </CardFooter>
            </Card>
          </Example>
          <Example
            kind="do"
            caption={{
              ja: '中を分けるときは、余白で分けます。',
              en: 'Divide the inside with spacing.',
            }}
          >
            <Card size="sm" className="w-full">
              <CardHeader>
                <CardTitle>{t({ ja: '連絡先', en: 'Contact' })}</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col gap-3">
                <p>{t({ ja: 'メール: 登録済み', en: 'Email: registered' })}</p>
                <p>{t({ ja: '電話: 未登録', en: 'Phone: not registered' })}</p>
              </CardContent>
            </Card>
          </Example>
          <Example
            kind="dont"
            caption={{
              ja: 'カードの中にカードを入れると、枠と余白が重なって読みにくくなります。',
              en: 'A card inside a card doubles the frame and the spacing and is hard to read.',
            }}
          >
            <Card size="sm" className="w-full">
              <CardHeader>
                <CardTitle>{t({ ja: '住所', en: 'Address' })}</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col gap-3">
                <Card size="sm">
                  <CardContent>
                    {t({ ja: '自宅: 登録済み', en: 'Home: registered' })}
                  </CardContent>
                </Card>
                <Card size="sm">
                  <CardContent>
                    {t({ ja: '勤務先: 未登録', en: 'Work: not registered' })}
                  </CardContent>
                </Card>
              </CardContent>
            </Card>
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
