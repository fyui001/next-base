import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { expect, userEvent, waitFor, within } from 'storybook/test'
import { TerminalIcon } from 'lucide-react'
import {
  CodeBlock,
  CodeBlockActions,
  CodeBlockContent,
  CodeBlockCopyButton,
  CodeBlockFooter,
  CodeBlockHeader,
  CodeBlockLine,
  CodeBlockTitle,
} from '@/components/ui/code-block'
import { useHighlightedCode } from '@/hooks/use-highlighted-code'
import { CodeBlockGuide } from './guides/CodeBlockGuide'

const highlighted = { timeout: 5000 }

const meta = {
  title: 'UI/CodeBlock',
  component: CodeBlock,
  parameters: { layout: 'padded' },
} satisfies Meta<typeof CodeBlock>

export default meta
type Story = StoryObj<typeof meta>

const SOURCE = `import { Button } from '@/components/ui/button'

export function Save({ pending }: { pending: boolean }) {
  return <Button disabled={pending}>Save</Button>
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

function stubClipboard() {
  Object.defineProperty(navigator, 'clipboard', {
    configurable: true,
    value: { writeText: () => Promise.resolve() },
  })
}

export const Guidelines: Story = {
  parameters: { layout: 'fullscreen' },
  render: () => <CodeBlockGuide />,
}

export const Default: Story = {
  render: () => (
    <CodeBlock className="mx-auto max-w-2xl">
      <CodeBlockHeader>
        <CodeBlockTitle>save.tsx</CodeBlockTitle>
        <CodeBlockActions>
          <CodeBlockCopyButton value={SOURCE} />
        </CodeBlockActions>
      </CodeBlockHeader>
      <Highlighted code={SOURCE} language="tsx" />
    </CodeBlock>
  ),
  play: async ({ canvasElement }) => {
    stubClipboard()
    const canvas = within(canvasElement)
    const token = await waitFor(() => {
      const element = canvasElement.querySelector<HTMLElement>(
        '[data-slot=code-block-line] span[style]',
      )
      expect(element).not.toBeNull()
      return element as HTMLElement
    }, highlighted)
    const root = document.documentElement
    const wasDark = root.classList.contains('dark')
    root.classList.remove('dark')
    const light = getComputedStyle(token).color
    root.classList.add('dark')
    const dark = getComputedStyle(token).color
    root.classList.toggle('dark', wasDark)
    await expect(light).not.toBe(dark)

    const content = canvasElement.querySelector(
      '[data-slot=code-block-content]',
    )
    await userEvent.tab()
    await expect(canvas.getByRole('button', { name: 'Copy' })).toHaveFocus()
    await userEvent.keyboard('{Enter}')
    await waitFor(() =>
      expect(canvas.getByRole('button', { name: 'Copied' })).toHaveFocus(),
    )
    await userEvent.tab()
    await expect(content).toHaveFocus()
  },
}

export const ReplacedLabels: Story = {
  render: () => (
    <CodeBlock className="mx-auto max-w-2xl">
      <CodeBlockHeader>
        <CodeBlockTitle>
          <TerminalIcon />
          ターミナル
        </CodeBlockTitle>
        <CodeBlockActions>
          <CodeBlockCopyButton
            value="yarn install"
            labels={{ copy: 'コピー', copied: 'コピーしました' }}
          />
        </CodeBlockActions>
      </CodeBlockHeader>
      <Highlighted code="yarn install" language="bash" />
    </CodeBlock>
  ),
  play: async ({ canvasElement }) => {
    stubClipboard()
    const canvas = within(canvasElement)
    const button = canvas.getByRole('button', { name: 'コピー' })
    button.focus()
    await userEvent.keyboard(' ')
    await waitFor(() => expect(button).toHaveAccessibleName('コピーしました'))
    await expect(
      canvas.getByText('コピーしました', { selector: '[aria-live]' }),
    ).toBeInTheDocument()
  },
}

export const LineNumbers: Story = {
  render: () => (
    <CodeBlock className="mx-auto max-w-2xl">
      <Highlighted code={SOURCE} language="tsx" lineNumbers />
    </CodeBlock>
  ),
  play: async ({ canvasElement }) => {
    await expect(
      canvasElement.querySelector('[data-slot=code-block-content]'),
    ).toHaveAttribute('data-numbered')
    await expect(
      canvasElement.querySelectorAll('[data-slot=code-block-line]'),
    ).toHaveLength(5)
  },
}

export const Diff: Story = {
  render: () => (
    <CodeBlock className="mx-auto max-w-2xl">
      <CodeBlockContent>
        <CodeBlockLine>{'function total(items) {'}</CodeBlockLine>
        <CodeBlockLine variant="removed">
          {'  return items.length'}
        </CodeBlockLine>
        <CodeBlockLine variant="added">
          {'  return items.reduce((sum, item) => sum + item.price, 0)'}
        </CodeBlockLine>
        <CodeBlockLine>{'}'}</CodeBlockLine>
      </CodeBlockContent>
    </CodeBlock>
  ),
  play: async ({ canvasElement }) => {
    const lines = canvasElement.querySelectorAll('[data-slot=code-block-line]')
    await expect(lines[1]).toHaveAttribute('data-variant', 'removed')
    await expect(lines[2]).toHaveAttribute('data-variant', 'added')
  },
}

export const Wrapped: Story = {
  render: () => (
    <CodeBlock className="mx-auto max-w-sm">
      <CodeBlockContent wrap>
        {
          'curl -X POST https://api.example.com/v1/reports --header "Authorization: Bearer $TOKEN" --data @report.json'
        }
      </CodeBlockContent>
    </CodeBlock>
  ),
  play: async ({ canvasElement }) => {
    const content = canvasElement.querySelector(
      '[data-slot=code-block-content]',
    ) as HTMLElement
    await expect(content.scrollWidth).toBeLessThanOrEqual(content.clientWidth)
  },
}

export const Scrolling: Story = {
  render: () => (
    <CodeBlock className="mx-auto max-w-sm">
      <CodeBlockContent>
        {
          'curl -X POST https://api.example.com/v1/reports --header "Authorization: Bearer $TOKEN" --data @report.json'
        }
      </CodeBlockContent>
    </CodeBlock>
  ),
  play: async ({ canvasElement }) => {
    const content = canvasElement.querySelector(
      '[data-slot=code-block-content]',
    ) as HTMLElement
    await userEvent.tab()
    await expect(content).toHaveFocus()
    await expect(content.scrollWidth).toBeGreaterThan(content.clientWidth)
  },
}

export const ErrorOutput: Story = {
  render: () => (
    <CodeBlock variant="destructive" size="sm" className="mx-auto max-w-2xl">
      <CodeBlockHeader>
        <CodeBlockTitle>Build failed</CodeBlockTitle>
      </CodeBlockHeader>
      <CodeBlockContent>
        {"TypeError: Cannot read properties of undefined (reading 'map')"}
      </CodeBlockContent>
      <CodeBlockFooter>app/page.tsx:12</CodeBlockFooter>
    </CodeBlock>
  ),
  play: async ({ canvasElement }) => {
    const block = canvasElement.querySelector('[data-slot=code-block]')
    await expect(block).toHaveAttribute('data-variant', 'destructive')
    await expect(block).toHaveAttribute('data-size', 'sm')
    await expect(block).toHaveTextContent('app/page.tsx:12')
  },
}
