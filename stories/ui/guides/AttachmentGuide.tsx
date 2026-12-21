import { FileTextIcon, ImageIcon, RotateCwIcon, XIcon } from 'lucide-react'
import {
  Attachment,
  AttachmentAction,
  AttachmentActions,
  AttachmentContent,
  AttachmentDescription,
  AttachmentGroup,
  AttachmentMedia,
  AttachmentTitle,
} from '@/components/ui/attachment'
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
    ja: '会話に付けたファイルや画像を、名前と種類の分かる札として見せるときに使います。',
    en: 'Use it to show a file or image attached to a conversation as a card with its name and kind.',
  },
  {
    ja: '送る前のファイルを選ぶ場面は FileUpload を使い、選んだあとの見せ方にこの部品を使います。',
    en: 'To pick files before sending, use FileUpload; use this component to show them afterwards.',
  },
]

const PARTS: { name: string; use: Text }[] = [
  {
    name: 'Attachment',
    use: {
      ja: '札の全体。state(idle、uploading、processing、error、done)、size(default、sm、xs)、orientation を受けます',
      en: 'The whole card. Takes state (idle, uploading, processing, error, done), size (default, sm, xs) and orientation',
    },
  },
  {
    name: 'AttachmentMedia',
    use: {
      ja: 'アイコンか画像。variant="image" で画像を敷き詰めます',
      en: 'An icon or an image. variant="image" fills it with the picture',
    },
  },
  {
    name: 'AttachmentTitle / AttachmentDescription',
    use: {
      ja: 'ファイル名と、種類や大きさ。長いと 1 行で切れます',
      en: 'The file name, and the kind or size. Long text is cut to one line',
    },
  },
  {
    name: 'AttachmentTrigger',
    use: {
      ja: '札の全体を押せるようにする透明なボタン。開く・プレビューに使います',
      en: 'A transparent button that makes the whole card pressable, for opening or previewing',
    },
  },
  {
    name: 'AttachmentActions / AttachmentAction',
    use: {
      ja: '外す、やり直すなどの小さなボタン',
      en: 'Small buttons such as remove or try again',
    },
  },
  {
    name: 'AttachmentGroup',
    use: {
      ja: '札を横に並べ、はみ出す分は横にスクロールします',
      en: 'Lays cards out in a row that scrolls sideways when it overflows',
    },
  },
]

const STATES: { name: string; look: Text }[] = [
  {
    name: 'idle',
    look: { ja: '縁が点線になります', en: 'The border turns dashed' },
  },
  {
    name: 'uploading / processing',
    look: {
      ja: '題に光が流れる動きが付きます(動きを減らす設定では止まります)',
      en: 'A shimmer runs over the title (it stops with reduced motion)',
    },
  },
  {
    name: 'error',
    look: {
      ja: '縁と印が destructive の色になります',
      en: 'The border and the mark take the destructive color',
    },
  },
  {
    name: 'done',
    look: { ja: 'ふつうの見た目', en: 'The normal look' },
  },
]

const WORDING: Text[] = [
  {
    ja: '説明には種類と大きさを書きます(「PDF · 240 KB」)。失敗したときは理由を書きます。',
    en: 'Put the kind and size in the description: “PDF · 240 KB”. On failure, say why.',
  },
  {
    ja: 'ボタンの名前にはファイル名を入れます(「contract.pdf を外す」)。',
    en: 'Include the file name in button names: “Remove contract.pdf”.',
  },
]

const A11Y: Text[] = [
  {
    ja: 'AttachmentTrigger と AttachmentAction には文字が無いので、必ず aria-label を付けます。',
    en: 'AttachmentTrigger and AttachmentAction have no text, so always give them an aria-label.',
  },
  {
    ja: 'Tab では、AttachmentTrigger、AttachmentAction の順に止まり、Enter か Space で押せます。',
    en: 'Tab stops on AttachmentTrigger and then on AttachmentAction; Enter or Space presses them.',
  },
  {
    ja: '状態は色と動きだけで伝えません。説明の文にも「送信中」「失敗」と書きます。',
    en: 'Do not show the state by color and motion alone; also say “Uploading” or “Failed” in the description.',
  },
  {
    ja: 'AttachmentGroup に aria-label を付けるときは role="group" も付けます。',
    en: 'When AttachmentGroup gets an aria-label, also give it role="group".',
  },
  {
    ja: '中に押せるもの(消すボタンなど)が無い AttachmentGroup は、横にスクロールできるよう tabIndex={0} と role="group"、aria-label を付けます。キーボードで並びにフォーカスを当て、矢印キーで送れるようにするためです。',
    en: 'An AttachmentGroup with nothing to press inside (no remove buttons) takes tabIndex={0}, role="group" and an aria-label, so that the keyboard can focus the row and scroll it with the arrow keys.',
  },
]

const CODE = `import {
  Attachment,
  AttachmentAction,
  AttachmentActions,
  AttachmentContent,
  AttachmentDescription,
  AttachmentMedia,
  AttachmentTitle,
  AttachmentTrigger,
} from '@/components/ui/attachment'

<Attachment>
  <AttachmentMedia>
    <FileTextIcon />
  </AttachmentMedia>
  <AttachmentContent>
    <AttachmentTitle>contract.pdf</AttachmentTitle>
    <AttachmentDescription>PDF · 240 KB</AttachmentDescription>
  </AttachmentContent>
  <AttachmentTrigger aria-label="Open contract.pdf" onClick={open} />
  <AttachmentActions>
    <AttachmentAction aria-label="Remove contract.pdf" onClick={remove}>
      <XIcon />
    </AttachmentAction>
  </AttachmentActions>
</Attachment>`

export function AttachmentGuide() {
  const t = useT()
  return (
    <DocPage
      title={{ ja: '添付', en: 'Attachment' }}
      lead={{
        ja: '会話に付けたファイルを、名前・種類・状態の分かる札で見せる部品です。shadcn の登録から入れています。',
        en: 'A component that shows a file attached to a conversation as a card with its name, kind and state. It comes from the shadcn registry.',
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
        <div className="flex flex-col items-start gap-3">
          {(['default', 'sm', 'xs'] as const).map((size) => (
            <Attachment key={size} size={size}>
              <AttachmentMedia>
                <FileTextIcon />
              </AttachmentMedia>
              <AttachmentContent>
                <AttachmentTitle>size = {size}</AttachmentTitle>
              </AttachmentContent>
            </Attachment>
          ))}
          <AttachmentGroup
            role="group"
            aria-label={t({ ja: '写真', en: 'Photos' })}
            tabIndex={0}
            className="w-full max-w-sm"
          >
            {['beach.jpg', 'mountain.jpg', 'city.jpg', 'forest.jpg'].map(
              (name) => (
                <Attachment key={name} orientation="vertical">
                  <AttachmentMedia>
                    <ImageIcon />
                  </AttachmentMedia>
                  <AttachmentContent>
                    <AttachmentTitle>{name}</AttachmentTitle>
                  </AttachmentContent>
                </Attachment>
              ),
            )}
          </AttachmentGroup>
        </div>
      </DocSection>

      <DocSection title={{ ja: '状態', en: 'States' }}>
        <div className="flex flex-col items-start gap-3">
          {(['idle', 'uploading', 'processing', 'error', 'done'] as const).map(
            (state) => (
              <Attachment key={state} state={state}>
                <AttachmentMedia>
                  <FileTextIcon />
                </AttachmentMedia>
                <AttachmentContent>
                  <AttachmentTitle>report.xlsx</AttachmentTitle>
                  <AttachmentDescription>{state}</AttachmentDescription>
                </AttachmentContent>
                {state === 'error' && (
                  <AttachmentActions>
                    <AttachmentAction
                      aria-label={t({ ja: 'やり直す', en: 'Try again' })}
                    >
                      <RotateCwIcon />
                    </AttachmentAction>
                  </AttachmentActions>
                )}
              </Attachment>
            ),
          )}
        </div>
        <DocTable
          head={[
            { ja: 'state', en: 'state' },
            { ja: '見た目', en: 'Look' },
          ]}
        >
          {STATES.map((state) => (
            <tr key={state.name}>
              <td className="wrap-anywhere">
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
            source={{
              label: 'Carbon Design System — File uploader',
              href: 'https://carbondesignsystem.com/components/file-uploader/usage/',
            }}
            caption={{
              ja: '失敗したら、どうすれば直るかを書きます。',
              en: 'On failure, say how to fix it.',
            }}
          >
            <Attachment state="error">
              <AttachmentMedia>
                <FileTextIcon />
              </AttachmentMedia>
              <AttachmentContent>
                <AttachmentTitle>report.xlsx</AttachmentTitle>
                <AttachmentDescription>
                  {t({
                    ja: '10MB以下のファイルにしてください',
                    en: 'Choose a file of 10 MB or less',
                  })}
                </AttachmentDescription>
              </AttachmentContent>
              <AttachmentActions>
                <AttachmentAction
                  aria-label={t({ ja: 'やり直す', en: 'Try again' })}
                >
                  <RotateCwIcon />
                </AttachmentAction>
              </AttachmentActions>
            </Attachment>
          </Example>
          <Example
            kind="dont"
            source={{
              label: 'WCAG 2.2 — Understanding Use of Color',
              href: 'https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html',
            }}
            caption={{
              ja: '色だけ変えて理由を書かないと、何が起きたか分かりません。',
              en: 'Changing only the color, without a reason, leaves people guessing.',
            }}
          >
            <Attachment state="error">
              <AttachmentMedia>
                <FileTextIcon />
              </AttachmentMedia>
              <AttachmentContent>
                <AttachmentTitle>report.xlsx</AttachmentTitle>
              </AttachmentContent>
              <AttachmentActions>
                <AttachmentAction aria-label={t({ ja: '外す', en: 'Remove' })}>
                  <XIcon />
                </AttachmentAction>
              </AttachmentActions>
            </Attachment>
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
