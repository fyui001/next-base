import { CircleAlertIcon, InfoIcon } from 'lucide-react'
import {
  Alert,
  AlertAction,
  AlertDescription,
  AlertTitle,
} from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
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
    ja: '画面の中に置いたまま、読んでおいてほしい知らせを出すときに使います。メンテナンスの予定や、保存に失敗したことなどです。',
    en: 'Use an alert for a message that stays on the screen and should be read, such as planned maintenance or a save that failed.',
  },
  {
    ja: '操作のすぐあとに出して、しばらくして消えてよい知らせは Sonner(トースト)を使います。',
    en: 'For a short message right after an action that may disappear on its own, use Sonner (a toast).',
  },
  {
    ja: '先へ進む前に答えてもらう必要があるなら AlertDialog を使います。Alert は操作を止めません。',
    en: 'When an answer is needed before going on, use AlertDialog. An alert does not block the screen.',
  },
  {
    ja: '入力欄ひとつの誤りは、その欄の FieldError に書きます。Alert はフォーム全体やページ全体の話に使います。',
    en: 'An error in one field goes in that field’s FieldError. Use an alert for something about the whole form or page.',
  },
]

const PARTS: { name: string; use: Text }[] = [
  {
    name: 'Alert',
    use: {
      ja: '全体。variant に default か destructive を渡します。最初の子に置いたアイコンは左の列に並びます',
      en: 'The whole box. variant is default or destructive. An icon placed as the first child sits in a column on the left',
    },
  },
  {
    name: 'AlertTitle',
    use: {
      ja: '何が起きたかを 1 行で書く見出し',
      en: 'A one-line heading that says what happened',
    },
  },
  {
    name: 'AlertDescription',
    use: {
      ja: '詳しい説明と、次にすること。段落を複数置けます',
      en: 'The details and what to do next. It can hold several paragraphs',
    },
  },
  {
    name: 'AlertAction',
    use: {
      ja: '右上に置くボタン。置くと本文の右側に場所が空きます',
      en: 'A button in the top-right corner. With it, the text leaves room on the right',
    },
  },
]

const KINDS: { name: string; use: Text }[] = [
  {
    name: 'default',
    use: {
      ja: 'お知らせ。情報を伝えるだけで、困ったことは起きていません',
      en: 'A notice. It passes on information; nothing has gone wrong',
    },
  },
  {
    name: 'destructive',
    use: {
      ja: '失敗や、データが失われるおそれ。文字とアイコンが destructive の色になります',
      en: 'A failure, or a risk of losing data. The text and icon take the destructive color',
    },
  },
]

const WORDING: Text[] = [
  {
    ja: '見出しには何が起きたかを書きます(「支払いに失敗しました」)。「エラー」「注意」だけでは何も伝わりません。',
    en: 'The title says what happened: “The payment failed”. “Error” or “Warning” alone says nothing.',
  },
  {
    ja: '説明には、次に何をすればよいかを書きます。',
    en: 'The description says what to do next.',
  },
  {
    ja: '色だけで種類を伝えません。アイコンと言葉でも分かるようにします。',
    en: 'Do not rely on color alone. The icon and the words carry the kind too.',
  },
]

const A11Y: Text[] = [
  {
    ja: 'Alert は role="alert" を持ちます。画面に入ったときに、スクリーンリーダーが読んでいる途中でも割り込んで読み上げます。',
    en: 'Alert has role="alert". When it appears, screen readers read it out at once, interrupting what they were reading.',
  },
  {
    ja: '急がない知らせ(取り込みが終わった、など)には role="status" を渡します。読み上げが今の文を終えてからになります。',
    en: 'For news that is not urgent (an import finished, for example), pass role="status". It is read after the current sentence.',
  },
  {
    ja: 'ページを開いたときから出ている説明のように、割り込んで読む必要が無いものには role={undefined} を渡します。',
    en: 'For text that is there from the moment the page opens and need not interrupt, pass role={undefined}.',
  },
  {
    ja: '読み上げられるのは、Alert が画面に入ったときです。あとから出す場合は、Alert を先に置いて中身を入れ替えるより、Alert ごと描くほうが確実に伝わります。',
    en: 'The message is announced when the alert enters the page. To show it later, rendering the whole alert is more reliable than filling an empty one.',
  },
  {
    ja: 'アイコンは飾りです。意味は AlertTitle に書きます。',
    en: 'The icon is decoration. Put the meaning in AlertTitle.',
  },
]

const CODE = `import {
  Alert,
  AlertAction,
  AlertDescription,
  AlertTitle,
} from '@/components/ui/alert'

<Alert variant="destructive">
  <CircleAlertIcon />
  <AlertTitle>The payment failed</AlertTitle>
  <AlertDescription>Check the card details and try again.</AlertDescription>
</Alert>

<Alert role="status">
  <InfoIcon />
  <AlertTitle>3 files were imported</AlertTitle>
  <AlertAction>
    <Button size="sm" variant="outline">Open</Button>
  </AlertAction>
</Alert>`

export function AlertGuide() {
  const t = useT()
  return (
    <DocPage
      title={{ ja: 'アラート', en: 'Alert' }}
      lead={{
        ja: '画面の中に置いて、知らせや失敗を伝える枠です。操作は止めません。',
        en: 'A box placed in the page that tells people about something or about a failure. It does not block the screen.',
      }}
    >
      <DocSection title={{ ja: 'いつ使うか', en: 'When to use' }}>
        <Rules items={WHEN} />
      </DocSection>

      <DocSection
        title={{ ja: '部品', en: 'Parts' }}
        lead={{
          ja: 'Alert の中に、要るものだけを並べます。',
          en: 'Place only the parts you need inside Alert.',
        }}
      >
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
        <div className="grid gap-4">
          <Alert role={undefined}>
            <InfoIcon />
            <AlertTitle>
              {t({
                ja: '日曜日にメンテナンスがあります',
                en: 'Maintenance on Sunday',
              })}
            </AlertTitle>
            <AlertDescription>
              {t({
                ja: '2 時から 4 時まで止まります。保存した内容は消えません。',
                en: 'The service stops from 2:00 to 4:00. Saved work is kept.',
              })}
            </AlertDescription>
          </Alert>
          <Alert variant="destructive" role={undefined}>
            <CircleAlertIcon />
            <AlertTitle>
              {t({
                ja: '支払いに失敗しました',
                en: 'The payment failed',
              })}
            </AlertTitle>
            <AlertDescription>
              {t({
                ja: 'カードが使えませんでした。カードの情報を確かめて、もう一度お試しください。',
                en: 'The card was declined. Check the card details and try again.',
              })}
            </AlertDescription>
          </Alert>
        </div>
        <DocTable
          head={[
            { ja: 'variant', en: 'variant' },
            { ja: '使う場面', en: 'Use for' },
          ]}
        >
          {KINDS.map((kind) => (
            <tr key={kind.name}>
              <td>
                <TokenName>{kind.name}</TokenName>
              </td>
              <td>{t(kind.use)}</td>
            </tr>
          ))}
        </DocTable>
      </DocSection>

      <DocSection title={{ ja: '状態', en: 'States' }}>
        <div className="grid gap-4">
          <Alert role={undefined}>
            <InfoIcon />
            <AlertTitle>{t({ ja: '見出しだけ', en: 'Title only' })}</AlertTitle>
          </Alert>
          <Alert role={undefined}>
            <InfoIcon />
            <AlertTitle>
              {t({
                ja: '新しい版があります',
                en: 'A new version is available',
              })}
            </AlertTitle>
            <AlertDescription>
              {t({
                ja: '読み込み直すと使えます。',
                en: 'Reload to use it.',
              })}
            </AlertDescription>
            <AlertAction>
              <Button size="sm" variant="outline">
                {t({ ja: '読み込み直す', en: 'Reload' })}
              </Button>
            </AlertAction>
          </Alert>
        </div>
      </DocSection>

      <DocSection title={{ ja: 'よい例とよくない例', en: 'Do and don’t' }}>
        <Examples>
          <Example
            kind="do"
            source={{
              label: 'Nielsen Norman Group — Error-Message Guidelines',
              href: 'https://www.nngroup.com/articles/error-message-guidelines/',
            }}
            caption={{
              ja: '何が起きたかと、次にすることを書きます。',
              en: 'Say what happened and what to do next.',
            }}
          >
            <Alert variant="destructive" role={undefined}>
              <CircleAlertIcon />
              <AlertTitle>
                {t({
                  ja: '保存できませんでした',
                  en: 'The file was not saved',
                })}
              </AlertTitle>
              <AlertDescription>
                {t({
                  ja: '通信が切れています。つながったら、もう一度保存してください。',
                  en: 'The connection is down. Save again once it is back.',
                })}
              </AlertDescription>
            </Alert>
          </Example>
          <Example
            kind="dont"
            source={{
              label: 'Nielsen Norman Group — Error-Message Guidelines',
              href: 'https://www.nngroup.com/articles/error-message-guidelines/',
            }}
            caption={{
              ja: '「エラー」だけでは、何が起きて何をすればよいのか分かりません。',
              en: '“Error” alone tells nobody what happened or what to do.',
            }}
          >
            <Alert variant="destructive" role={undefined}>
              <CircleAlertIcon />
              <AlertTitle>{t({ ja: 'エラー', en: 'Error' })}</AlertTitle>
            </Alert>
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
