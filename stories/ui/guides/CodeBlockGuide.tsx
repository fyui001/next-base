import {
  CodeBlock,
  CodeBlockActions,
  CodeBlockContent,
  CodeBlockCopyButton,
  CodeBlockHeader,
  CodeBlockLine,
  CodeBlockTitle,
} from '@/components/ui/code-block'
import { useHighlightedCode } from '@/hooks/use-highlighted-code'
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

const SAMPLE = `export function total(items: { price: number }[]) {
  return items.reduce((sum, item) => sum + item.price, 0)
}
`

function Highlighted({
  code,
  language,
  lineNumbers,
}: {
  code: string
  language: string
  lineNumbers?: boolean
}) {
  const lines = useHighlightedCode(code, language)
  return (
    <CodeBlockContent lineNumbers={lineNumbers}>
      {lines.map((line, index) => (
        <CodeBlockLine key={index}>{line}</CodeBlockLine>
      ))}
    </CodeBlockContent>
  )
}

const WHEN: Text[] = [
  {
    ja: 'コードやコマンド、エラーの全文を、そのまま写せる形で見せるときに使います。',
    en: 'Use it to show code, commands or a full error message in a form that can be copied as it is.',
  },
  {
    ja: '文の中の短いコードは <code> にします。この部品は段落として独立したコードに使います。',
    en: 'For short code inside a sentence, use <code>. This component is for code that stands as its own block.',
  },
]

const PARTS: { name: string; use: Text }[] = [
  {
    name: 'CodeBlock',
    use: {
      ja: '全体。variant(default、destructive)と size(default、sm)を受けます',
      en: 'The whole block. Takes variant (default, destructive) and size (default, sm)',
    },
  },
  {
    name: 'CodeBlockHeader / CodeBlockTitle',
    use: {
      ja: 'ファイル名や言語の見出し',
      en: 'A heading with the file name or language',
    },
  },
  {
    name: 'CodeBlockActions',
    use: {
      ja: '操作のボタン。見出しの外に直接置くと右上に浮き、カーソルを載せるかフォーカスしたときに出ます(タッチの端末では常に出ます)',
      en: 'Action buttons. Placed directly in CodeBlock, they float top right and appear on hover or focus (always on touch devices)',
    },
  },
  {
    name: 'CodeBlockCopyButton',
    use: {
      ja: 'value をクリップボードへ写すボタン。labels で読み上げ名を替えます(既定は Copy と Copied)',
      en: 'Copies value to the clipboard. labels replaces its spoken names (Copy and Copied by default)',
    },
  },
  {
    name: 'CodeBlockContent',
    use: {
      ja: 'コードの本体(<pre>)。wrap で折り返し、lineNumbers で行番号を付けます',
      en: 'The code itself (<pre>). wrap wraps long lines; lineNumbers adds line numbers',
    },
  },
  {
    name: 'CodeBlockLine',
    use: {
      ja: '1 行。variant の added、removed、highlighted で差分や強調を見せます',
      en: 'One line. variant added, removed or highlighted shows a diff or emphasis',
    },
  },
]

const WORDING: Text[] = [
  {
    ja: '見出しにはファイル名か、何のコマンドかを書きます。',
    en: 'Title it with the file name or what the command does.',
  },
  {
    ja: 'コピーのボタンの読み上げ名は labels で画面の言葉にします(「コピー」「コピーしました」)。',
    en: 'Put the copy button’s names in the screen’s language with labels.',
  },
]

const A11Y: Text[] = [
  {
    ja: '本体は Tab で止まるので、横に長いコードも矢印キーでスクロールできます。',
    en: 'The code body is reachable with Tab, so long lines can be scrolled with the arrow keys.',
  },
  {
    ja: 'コピーのボタンは押したあと名前が Copied に変わり、同じ言葉が読み上げの知らせ(aria-live)でも伝わります。2 秒で元に戻ります。',
    en: 'After a press, the copy button’s name changes to Copied and the same word is announced through a live region. It returns after two seconds.',
  },
  {
    ja: '色分けは github-light と github-dark の 2 組で、明るい画面と暗い画面のどちらでも字が読めます。',
    en: 'Highlighting uses github-light and github-dark, so code stays readable on light and dark screens.',
  },
  {
    ja: '差分の行は色だけでなく、行頭の + と − でも分かります。',
    en: 'Diff lines are marked by + and − at the start, not by color alone.',
  },
]

const CODE = `import {
  CodeBlock,
  CodeBlockActions,
  CodeBlockContent,
  CodeBlockCopyButton,
  CodeBlockHeader,
  CodeBlockLine,
  CodeBlockTitle,
} from '@/components/ui/code-block'
import { useHighlightedCode } from '@/hooks/use-highlighted-code'

function Highlighted({ code, language }) {
  const lines = useHighlightedCode(code, language)
  return (
    <CodeBlockContent>
      {lines.map((line, index) => (
        <CodeBlockLine key={index}>{line}</CodeBlockLine>
      ))}
    </CodeBlockContent>
  )
}

<CodeBlock>
  <CodeBlockHeader>
    <CodeBlockTitle>total.ts</CodeBlockTitle>
    <CodeBlockActions>
      <CodeBlockCopyButton
        value={code}
        labels={{ copy: 'Copy', copied: 'Copied' }}
      />
    </CodeBlockActions>
  </CodeBlockHeader>
  <Highlighted code={code} language="ts" />
</CodeBlock>`

export function CodeBlockGuide() {
  const t = useT()
  const labels = {
    copy: t({ ja: 'コピー', en: 'Copy' }),
    copied: t({ ja: 'コピーしました', en: 'Copied' }),
  }
  return (
    <DocPage
      title={{ ja: 'コードブロック', en: 'Code block' }}
      lead={{
        ja: 'コードを色分けして見せ、そのまま写せるようにする部品です。shadcn の登録から入れていて、色分けは shiki です。',
        en: 'A component that shows highlighted code that can be copied as it is. It comes from the shadcn registry; shiki does the highlighting.',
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
        <div className="flex flex-col gap-4">
          <CodeBlock>
            <CodeBlockHeader>
              <CodeBlockTitle>total.ts</CodeBlockTitle>
              <CodeBlockActions>
                <CodeBlockCopyButton value={SAMPLE} labels={labels} />
              </CodeBlockActions>
            </CodeBlockHeader>
            <Highlighted code={SAMPLE} language="ts" />
          </CodeBlock>
          <CodeBlock>
            <Highlighted code={SAMPLE} language="ts" lineNumbers />
          </CodeBlock>
          <CodeBlock size="sm">
            <CodeBlockContent>
              <CodeBlockLine>
                {'return items.reduce((sum, item) => {'}
              </CodeBlockLine>
              <CodeBlockLine variant="removed">
                {'  return sum + 1'}
              </CodeBlockLine>
              <CodeBlockLine variant="added">
                {'  return sum + item.price'}
              </CodeBlockLine>
              <CodeBlockLine>{'}, 0)'}</CodeBlockLine>
            </CodeBlockContent>
          </CodeBlock>
          <CodeBlock variant="destructive" size="sm">
            <CodeBlockContent>
              {
                "TypeError: Cannot read properties of undefined (reading 'price')"
              }
            </CodeBlockContent>
          </CodeBlock>
        </div>
      </DocSection>

      <DocSection title={{ ja: 'よい例とよくない例', en: 'Do and don’t' }}>
        <Examples>
          <Example
            kind="do"
            source={{
              label: 'Carbon Design System — Code snippet',
              href: 'https://carbondesignsystem.com/components/code-snippet/usage/',
            }}
            caption={{
              ja: '打つコマンドは 1 行に収めます。',
              en: 'Keep a command to run on one line.',
            }}
          >
            <CodeBlock size="sm" className="w-64">
              <CodeBlockHeader>
                <CodeBlockTitle>
                  {t({ ja: 'ターミナル', en: 'Terminal' })}
                </CodeBlockTitle>
                <CodeBlockActions>
                  <CodeBlockCopyButton value="yarn install" labels={labels} />
                </CodeBlockActions>
              </CodeBlockHeader>
              <Highlighted code="yarn install" language="bash" />
            </CodeBlock>
          </Example>
          <Example
            kind="dont"
            source={{
              label: 'Carbon Design System — Code snippet',
              href: 'https://carbondesignsystem.com/components/code-snippet/usage/',
            }}
            caption={{
              ja: '文の中の 1 語のためにブロックを使うと、読む流れが切れます。',
              en: 'A block for a single word inside a sentence breaks the flow of reading.',
            }}
          >
            <div className="flex w-64 flex-col gap-2 text-sm">
              <span>
                {t({ ja: '次の値を入れます:', en: 'Enter the value:' })}
              </span>
              <CodeBlock size="sm">
                <CodeBlockContent>true</CodeBlockContent>
              </CodeBlock>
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
