import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { expect, fn, userEvent, waitFor, within } from 'storybook/test'
import { CopyIcon, FileTextIcon, ThumbsUpIcon } from 'lucide-react'
import {
  Attachment,
  AttachmentContent,
  AttachmentDescription,
  AttachmentMedia,
  AttachmentTitle,
} from '@/components/ui/attachment'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Bubble, BubbleContent } from '@/components/ui/bubble'
import { Button } from '@/components/ui/button'
import {
  CodeBlock,
  CodeBlockActions,
  CodeBlockContent,
  CodeBlockCopyButton,
  CodeBlockHeader,
  CodeBlockLine,
  CodeBlockTitle,
} from '@/components/ui/code-block'
import {
  Message,
  MessageAvatar,
  MessageContent,
  MessageFooter,
  MessageGroup,
  MessageHeader,
} from '@/components/ui/message'
import {
  MessageScroller,
  MessageScrollerButton,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerProvider,
  MessageScrollerViewport,
} from '@/components/ui/message-scroller'
import {
  Questionnaire,
  QuestionnaireActions,
  QuestionnaireChoice,
  QuestionnaireChoices,
  QuestionnaireItem,
  QuestionnaireNext,
  QuestionnairePrevious,
  QuestionnaireProgress,
  QuestionnaireSubmit,
  QuestionnaireTitle,
} from '@/components/ui/questionnaire'
import { useHighlightedCode } from '@/hooks/use-highlighted-code'
import { MessageGuide } from './guides/MessageGuide'

const meta = {
  title: 'UI/Message',
  component: Message,
  parameters: { layout: 'padded' },
} satisfies Meta<typeof Message>

export default meta
type Story = StoryObj<typeof meta>

export const Guidelines: Story = {
  parameters: { layout: 'fullscreen' },
  render: () => <MessageGuide />,
}

export const Default: Story = {
  render: () => (
    <MessageGroup className="mx-auto max-w-xl">
      <Message align="end">
        <MessageContent>
          <Bubble>
            <BubbleContent>Can you summarise the meeting notes?</BubbleContent>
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
          <Bubble variant="muted">
            <BubbleContent>
              The team agreed to ship the beta on Friday and to collect feedback
              for two weeks.
            </BubbleContent>
          </Bubble>
        </MessageContent>
      </Message>
    </MessageGroup>
  ),
  play: async ({ canvasElement }) => {
    const messages = canvasElement.querySelectorAll('[data-slot=message]')
    await expect(messages).toHaveLength(2)
    await expect(messages[0]).toHaveAttribute('data-align', 'end')
    await expect(messages[1]).toHaveAttribute('data-align', 'start')
    await expect(messages[1]).toHaveTextContent('ship the beta on Friday')
  },
}

const copyMessage = fn()

export const WithHeaderAndFooter: Story = {
  render: () => (
    <MessageGroup className="mx-auto max-w-xl">
      <Message>
        <MessageAvatar>
          <Avatar>
            <AvatarFallback>MK</AvatarFallback>
          </Avatar>
        </MessageAvatar>
        <MessageContent>
          <MessageHeader>Mika · 10:24</MessageHeader>
          <Bubble variant="secondary">
            <BubbleContent>The build is green again.</BubbleContent>
          </Bubble>
          <MessageFooter className="gap-1">
            <Button
              variant="ghost"
              size="icon-xs"
              aria-label="Copy message"
              onClick={() => copyMessage()}
            >
              <CopyIcon />
            </Button>
            <Button variant="ghost" size="icon-xs" aria-label="Good answer">
              <ThumbsUpIcon />
            </Button>
          </MessageFooter>
        </MessageContent>
      </Message>
    </MessageGroup>
  ),
  play: async ({ canvasElement }) => {
    copyMessage.mockClear()
    const canvas = within(canvasElement)
    await expect(canvas.getByText('Mika · 10:24')).toBeVisible()
    await userEvent.tab()
    await expect(
      canvas.getByRole('button', { name: 'Copy message' }),
    ).toHaveFocus()
    await userEvent.keyboard('{Enter}')
    await expect(copyMessage).toHaveBeenCalledTimes(1)
    await userEvent.tab()
    await expect(
      canvas.getByRole('button', { name: 'Good answer' }),
    ).toHaveFocus()
  },
}

export const LongText: Story = {
  render: () => (
    <MessageGroup className="mx-auto max-w-xl">
      <Message align="end">
        <MessageContent>
          <Bubble>
            <BubbleContent>
              https://example.com/a/very/long/link/that/has/no/spaces/at/all/and/must/still/wrap/inside/the/bubble
            </BubbleContent>
          </Bubble>
        </MessageContent>
      </Message>
    </MessageGroup>
  ),
  play: async ({ canvasElement }) => {
    const bubble = canvasElement.querySelector(
      '[data-slot=bubble-content]',
    ) as HTMLElement
    await expect(bubble.scrollWidth).toBeLessThanOrEqual(bubble.clientWidth)
  },
}

const SNIPPET = `export function sumByRegion(rows: { region: string; sales: number }[]) {
  const totals = new Map<string, number>()
  for (const row of rows) {
    totals.set(row.region, (totals.get(row.region) ?? 0) + row.sales)
  }
  return totals
}
`

function HighlightedSnippet() {
  const lines = useHighlightedCode(SNIPPET, 'ts')
  return (
    <CodeBlockContent>
      {lines.map((line, index) => (
        <CodeBlockLine key={index}>{line}</CodeBlockLine>
      ))}
    </CodeBlockContent>
  )
}

function Conversation() {
  return (
    <div className="mx-auto flex h-dvh w-full max-w-2xl flex-col">
      <MessageScrollerProvider>
        <MessageScroller>
          <MessageScrollerViewport aria-label="Conversation">
            <MessageScrollerContent className="p-4">
              <MessageScrollerItem>
                <Message align="end">
                  <MessageContent>
                    <Attachment>
                      <AttachmentMedia>
                        <FileTextIcon />
                      </AttachmentMedia>
                      <AttachmentContent>
                        <AttachmentTitle>sales-2026-q4.csv</AttachmentTitle>
                        <AttachmentDescription>
                          CSV · 18 KB
                        </AttachmentDescription>
                      </AttachmentContent>
                    </Attachment>
                    <Bubble>
                      <BubbleContent>
                        Which region grew the most last quarter?
                      </BubbleContent>
                    </Bubble>
                  </MessageContent>
                </Message>
              </MessageScrollerItem>
              <MessageScrollerItem>
                <Message>
                  <MessageContent>
                    <Bubble variant="ghost">
                      <BubbleContent>
                        The West region grew the most, by 18 percent. Here is a
                        function that reads the file and adds up each region.
                      </BubbleContent>
                    </Bubble>
                    <CodeBlock>
                      <CodeBlockHeader>
                        <CodeBlockTitle>sum-by-region.ts</CodeBlockTitle>
                        <CodeBlockActions>
                          <CodeBlockCopyButton value={SNIPPET} />
                        </CodeBlockActions>
                      </CodeBlockHeader>
                      <HighlightedSnippet />
                    </CodeBlock>
                  </MessageContent>
                </Message>
              </MessageScrollerItem>
              <MessageScrollerItem>
                <Message align="end">
                  <MessageContent>
                    <Bubble>
                      <BubbleContent>Can you make a chart of it?</BubbleContent>
                    </Bubble>
                  </MessageContent>
                </Message>
              </MessageScrollerItem>
              <MessageScrollerItem scrollAnchor>
                <Message>
                  <MessageContent>
                    <Bubble variant="ghost">
                      <BubbleContent>
                        Sure. Two questions first, so the chart fits.
                      </BubbleContent>
                    </Bubble>
                    <Questionnaire
                      shortcuts="letters"
                      className="rounded-2xl border p-4"
                      onSubmit={(event) => event.preventDefault()}
                    >
                      <QuestionnaireProgress />
                      <QuestionnaireItem name="chart" required>
                        <QuestionnaireTitle>
                          Which kind of chart?
                        </QuestionnaireTitle>
                        <QuestionnaireChoices>
                          <QuestionnaireChoice value="bar">
                            Bar chart
                          </QuestionnaireChoice>
                          <QuestionnaireChoice value="line">
                            Line chart
                          </QuestionnaireChoice>
                        </QuestionnaireChoices>
                      </QuestionnaireItem>
                      <QuestionnaireItem name="period" required>
                        <QuestionnaireTitle>Which period?</QuestionnaireTitle>
                        <QuestionnaireChoices>
                          <QuestionnaireChoice value="quarter">
                            Last quarter
                          </QuestionnaireChoice>
                          <QuestionnaireChoice value="year">
                            Last 12 months
                          </QuestionnaireChoice>
                        </QuestionnaireChoices>
                      </QuestionnaireItem>
                      <QuestionnaireActions>
                        <QuestionnairePrevious />
                        <QuestionnaireNext />
                        <QuestionnaireSubmit>
                          Make the chart
                        </QuestionnaireSubmit>
                      </QuestionnaireActions>
                    </Questionnaire>
                  </MessageContent>
                </Message>
              </MessageScrollerItem>
            </MessageScrollerContent>
          </MessageScrollerViewport>
          <MessageScrollerButton />
        </MessageScroller>
      </MessageScrollerProvider>
    </div>
  )
}

export const ConversationScreen: Story = {
  name: 'Conversation',
  parameters: { layout: 'fullscreen' },
  render: () => <Conversation />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const viewport = canvas.getByRole('region', { name: 'Conversation' })
    await expect(canvas.getByRole('log')).toBeInTheDocument()
    await expect(canvas.getByText('sales-2026-q4.csv')).toBeInTheDocument()

    await waitFor(
      () =>
        expect(
          canvasElement.querySelector(
            '[data-slot=code-block-line] span[style]',
          ),
        ).not.toBeNull(),
      { timeout: 5000 },
    )

    const bar = canvas.getByRole('radio', { name: /Bar chart/ })
    bar.focus()
    await userEvent.keyboard('b')
    await expect(
      canvas.getByRole('radio', { name: /Line chart/ }),
    ).toBeChecked()
    await userEvent.keyboard('{Enter}')
    await waitFor(() =>
      expect(canvas.getByRole('progressbar')).toHaveAttribute(
        'aria-valuenow',
        '2',
      ),
    )
    await expect(viewport.scrollWidth).toBeLessThanOrEqual(viewport.clientWidth)
  },
}
