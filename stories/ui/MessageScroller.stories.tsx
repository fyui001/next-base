import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { expect, userEvent, waitFor, within } from 'storybook/test'
import { Bubble, BubbleContent } from '@/components/ui/bubble'
import { Message, MessageContent } from '@/components/ui/message'
import {
  MessageScroller,
  MessageScrollerButton,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerProvider,
  MessageScrollerViewport,
} from '@/components/ui/message-scroller'
import { MessageScrollerGuide } from './guides/MessageScrollerGuide'

const meta = {
  title: 'UI/MessageScroller',
  component: MessageScroller,
  parameters: { layout: 'padded' },
} satisfies Meta<typeof MessageScroller>

export default meta
type Story = StoryObj<typeof meta>

const MESSAGES = Array.from({ length: 16 }, (_, index) => ({
  id: `m${index + 1}`,
  mine: index % 2 === 0,
  text:
    index % 2 === 0
      ? `Question ${index / 2 + 1}: what changed in step ${index / 2 + 1}?`
      : `Step ${(index + 1) / 2} now checks the input before saving, so a wrong value is caught early.`,
}))

function Thread({
  label,
  buttonLabel,
  defaultScrollPosition,
}: {
  label?: string
  buttonLabel?: string
  defaultScrollPosition?: 'start' | 'end'
}) {
  return (
    <div className="mx-auto h-96 max-w-xl rounded-2xl border">
      <MessageScrollerProvider defaultScrollPosition={defaultScrollPosition}>
        <MessageScroller>
          <MessageScrollerViewport aria-label={label}>
            <MessageScrollerContent className="gap-4 p-4">
              {MESSAGES.map((message) => (
                <MessageScrollerItem key={message.id} messageId={message.id}>
                  <Message align={message.mine ? 'end' : 'start'}>
                    <MessageContent>
                      <Bubble variant={message.mine ? 'default' : 'muted'}>
                        <BubbleContent>{message.text}</BubbleContent>
                      </Bubble>
                    </MessageContent>
                  </Message>
                </MessageScrollerItem>
              ))}
            </MessageScrollerContent>
          </MessageScrollerViewport>
          <MessageScrollerButton label={buttonLabel} />
          <MessageScrollerButton direction="start" />
        </MessageScroller>
      </MessageScrollerProvider>
    </div>
  )
}

export const Guidelines: Story = {
  parameters: { layout: 'fullscreen' },
  render: () => <MessageScrollerGuide />,
}

export const Default: Story = {
  render: () => <Thread />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const viewport = await canvas.findByRole('region', { name: 'Messages' })
    await expect(canvas.getByRole('log')).toHaveAttribute(
      'aria-relevant',
      'additions',
    )
    await waitFor(() =>
      expect(
        viewport.scrollHeight - viewport.scrollTop - viewport.clientHeight,
      ).toBeLessThan(2),
    )

    viewport.scrollTop = 0
    const toEnd = canvas.getByRole('button', { name: 'Scroll to end' })
    await waitFor(() => expect(toEnd).toHaveAttribute('data-active', 'true'))

    await userEvent.tab()
    await expect(viewport).toHaveFocus()
    await userEvent.tab()
    await expect(toEnd).toHaveFocus()
    await userEvent.keyboard('{Enter}')
    await waitFor(() =>
      expect(
        viewport.scrollHeight - viewport.scrollTop - viewport.clientHeight,
      ).toBeLessThan(2),
    )
  },
}

export const StartAtTop: Story = {
  render: () => (
    <Thread
      defaultScrollPosition="start"
      label="会話"
      buttonLabel="いちばん下へ"
    />
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const viewport = await canvas.findByRole('region', { name: '会話' })
    await waitFor(() => expect(viewport.scrollTop).toBe(0))
    await waitFor(() =>
      expect(
        canvas.getByRole('button', { name: 'いちばん下へ' }),
      ).toHaveAttribute('data-active', 'true'),
    )
  },
}
