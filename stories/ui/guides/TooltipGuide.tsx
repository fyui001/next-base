import { Bold, Copy, Italic, Trash2, Underline } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip'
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

type Side = 'top' | 'right' | 'bottom' | 'left'

const SIDES: Side[] = ['top', 'right', 'bottom', 'left']

const WHEN: Text[] = [
  {
    ja: 'アイコンだけのボタンの名前や、短い補足を出すときに使います。マウスを載せるか、キーボードでフォーカスすると出ます。',
    en: 'Use a tooltip for the name of an icon-only button or a short hint. It appears on hover and on keyboard focus.',
  },
  {
    ja: '指で触っても出ません。なくても操作できる内容だけを入れます。',
    en: 'It does not appear on touch. Put in only what people can do without.',
  },
  {
    ja: 'リンクやボタンを中に置きたいとき、文が長いときは Popover を使います。',
    en: 'Use Popover when it needs a link or a button inside, or when the text is long.',
  },
  {
    ja: '入力の決まりやエラーは、いつも見える FieldDescription と FieldError に書きます。',
    en: 'Write input rules and errors in FieldDescription and FieldError, where they are always visible.',
  },
]

const PROPS: { name: string; where: string; use: Text }[] = [
  {
    name: 'delay',
    where: 'TooltipProvider',
    use: {
      ja: '載せてから出るまでの時間(ミリ秒)。この部品では初めの値が 0 です。囲んだ中のツールチップ全部に効きます',
      en: 'The time in milliseconds before it opens on hover. The default in this component is 0. Applies to every tooltip inside',
    },
  },
  {
    name: 'side',
    where: 'TooltipContent',
    use: {
      ja: '出す側。初めの値は top です',
      en: 'The side it opens on. The default is top',
    },
  },
  {
    name: 'align',
    where: 'TooltipContent',
    use: {
      ja: 'そろえ方。初めの値は center です',
      en: 'How it lines up. The default is center',
    },
  },
  {
    name: 'sideOffset',
    where: 'TooltipContent',
    use: {
      ja: '相手とのすき間。初めの値は 4 です',
      en: 'The gap between it and the trigger. The default is 4',
    },
  },
]

const WORDING: Text[] = [
  {
    ja: '名詞か、動詞で始まる短い言葉にします(「コピー」「太字」)。文にしません。',
    en: 'Use a noun or a short phrase that starts with a verb (“Copy”, “Bold”), not a sentence.',
  },
  {
    ja: '句点は付けません。幅は max-w-xs までで、それより長いと折り返します。',
    en: 'No full stop. The width is capped at max-w-xs and longer text wraps.',
  },
  {
    ja: 'ボタンに見えている字をくり返しません。',
    en: 'Do not repeat the text that the button already shows.',
  },
]

const A11Y: Text[] = [
  {
    ja: 'ツールチップの字は、相手の名前や説明として読み上げに結び付きません。アイコンだけのボタンには、同じ言葉を aria-label でも付けます。',
    en: 'The tooltip text is not linked to its trigger as a name or description. Give an icon-only button the same words in aria-label.',
  },
  {
    ja: 'Tab でフォーカスすると出て、Esc で閉じます。',
    en: 'It opens on Tab focus and closes with Esc.',
  },
  {
    ja: 'TooltipTrigger はフォーカスできる要素にします。render に Button を渡します。',
    en: 'Make TooltipTrigger a focusable element. Pass a Button to render.',
  },
  {
    ja: '使えない(disabled)ボタンはフォーカスできないので、キーボードではツールチップを出せません。押せない理由は近くに書きます。',
    en: 'A disabled button cannot take focus, so the keyboard cannot open its tooltip. Write the reason it is disabled nearby.',
  },
]

const CODE = `import { Copy } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip'

<TooltipProvider delay={300}>
  <Tooltip>
    <TooltipTrigger
      render={<Button variant="ghost" size="icon" aria-label="Copy" />}
    >
      <Copy />
    </TooltipTrigger>
    <TooltipContent side="bottom">Copy</TooltipContent>
  </Tooltip>
</TooltipProvider>`

export function TooltipGuide() {
  const t = useT()
  return (
    <TooltipProvider>
      <DocPage
        title={{ ja: 'ツールチップ', en: 'Tooltip' }}
        lead={{
          ja: 'マウスを載せるかフォーカスすると、短い名前や補足を出す部品です。',
          en: 'A short name or hint that appears on hover and focus.',
        }}
      >
        <DocSection title={{ ja: 'いつ使うか', en: 'When to use' }}>
          <Rules items={WHEN} />
        </DocSection>

        <DocSection
          title={{ ja: '出す位置と時間', en: 'Position and delay' }}
          lead={{
            ja: '下のボタンに載せると、それぞれの側に出ます。',
            en: 'Hover the buttons below to see each side.',
          }}
        >
          <div className="flex flex-wrap items-center gap-3">
            {SIDES.map((side) => (
              <Tooltip key={side}>
                <TooltipTrigger render={<Button variant="outline" />}>
                  {side}
                </TooltipTrigger>
                <TooltipContent side={side}>
                  {t({ ja: 'コピー', en: 'Copy' })}
                </TooltipContent>
              </Tooltip>
            ))}
          </div>
          <DocTable
            head={[
              { ja: 'prop', en: 'prop' },
              { ja: '付ける先', en: 'Set on' },
              { ja: '意味', en: 'Meaning' },
            ]}
          >
            {PROPS.map((item) => (
              <tr key={item.name}>
                <td>
                  <TokenName>{item.name}</TokenName>
                </td>
                <td>
                  <TokenName>{item.where}</TokenName>
                </td>
                <td>{t(item.use)}</td>
              </tr>
            ))}
          </DocTable>
        </DocSection>

        <DocSection title={{ ja: 'よい例とよくない例', en: 'Do and don’t' }}>
          <Examples>
            <Example
              kind="do"
              caption={{
                ja: 'アイコンだけのボタンに、名前を出します。aria-label にも同じ言葉を入れます。',
                en: 'Show the name of an icon-only button, with the same words in aria-label.',
              }}
              source={{
                label: 'Base UI — Tooltip',
                href: 'https://base-ui.com/react/components/tooltip',
              }}
            >
              {[
                { Icon: Bold, label: { ja: '太字', en: 'Bold' } },
                { Icon: Italic, label: { ja: '斜体', en: 'Italic' } },
                { Icon: Underline, label: { ja: '下線', en: 'Underline' } },
              ].map(({ Icon, label }) => (
                <Tooltip key={label.en}>
                  <TooltipTrigger
                    render={
                      <Button
                        variant="outline"
                        size="icon"
                        aria-label={t(label)}
                      />
                    }
                  >
                    <Icon />
                  </TooltipTrigger>
                  <TooltipContent>{t(label)}</TooltipContent>
                </Tooltip>
              ))}
            </Example>
            <Example
              kind="dont"
              caption={{
                ja: '見えているラベルをくり返すだけのツールチップは付けません。',
                en: 'Do not add a tooltip that only repeats the visible label.',
              }}
              source={{
                label: 'Nielsen Norman Group — Tooltip Guidelines',
                href: 'https://www.nngroup.com/articles/tooltip-guidelines/',
              }}
            >
              <Tooltip>
                <TooltipTrigger render={<Button variant="outline" />}>
                  <Copy data-icon="inline-start" />
                  {t({ ja: 'コピー', en: 'Copy' })}
                </TooltipTrigger>
                <TooltipContent>
                  {t({ ja: 'コピー', en: 'Copy' })}
                </TooltipContent>
              </Tooltip>
            </Example>
            <Example
              kind="do"
              caption={{
                ja: 'ツールチップの文は短くします。',
                en: 'Keep tooltip text brief.',
              }}
              source={{
                label: 'Nielsen Norman Group — Tooltip Guidelines',
                href: 'https://www.nngroup.com/articles/tooltip-guidelines/',
              }}
            >
              <Tooltip>
                <TooltipTrigger
                  render={
                    <Button
                      variant="ghost"
                      size="icon"
                      aria-label={t({
                        ja: 'ごみ箱に移す',
                        en: 'Move to trash',
                      })}
                    />
                  }
                >
                  <Trash2 />
                </TooltipTrigger>
                <TooltipContent>
                  {t({ ja: 'ごみ箱に移す', en: 'Move to trash' })}
                </TooltipContent>
              </Tooltip>
            </Example>
            <Example
              kind="dont"
              caption={{
                ja: '知らないと困る説明を入れません。指で触る画面では読めません。',
                en: 'Do not hide what people must know. It cannot be read on touch screens.',
              }}
              source={{
                label: 'Base UI — Tooltip',
                href: 'https://base-ui.com/react/components/tooltip',
              }}
            >
              <Tooltip>
                <TooltipTrigger render={<Button variant="destructive" />}>
                  {t({ ja: '削除', en: 'Delete' })}
                </TooltipTrigger>
                <TooltipContent>
                  {t({
                    ja: '削除すると、このユーザーのファイルもすべて消え、元に戻せません。',
                    en: 'Deleting also removes all of this user’s files and cannot be undone.',
                  })}
                </TooltipContent>
              </Tooltip>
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
    </TooltipProvider>
  )
}
