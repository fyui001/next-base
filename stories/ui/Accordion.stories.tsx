import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { expect, userEvent, waitFor, within } from 'storybook/test'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import { AccordionGuide } from './guides/AccordionGuide'

const meta = {
  title: 'UI/Accordion',
  component: Accordion,
  parameters: { layout: 'padded' },
} satisfies Meta<typeof Accordion>

export default meta
type Story = StoryObj<typeof meta>

export const Guidelines: Story = {
  parameters: { layout: 'fullscreen' },
  render: () => <AccordionGuide />,
}

const QUESTIONS = [
  {
    value: 'shipping',
    question: 'How long does shipping take?',
    answer: 'Orders arrive within 3 to 5 business days.',
  },
  {
    value: 'returns',
    question: 'Can I return an item?',
    answer: 'Yes, within 30 days of delivery, unused and in its box.',
  },
  {
    value: 'payment',
    question: 'Which payment methods do you accept?',
    answer: 'Credit cards, bank transfer and convenience store payment.',
  },
]

function Questions(props: React.ComponentProps<typeof Accordion>) {
  return (
    <Accordion className="max-w-lg" {...props}>
      {QUESTIONS.map((item) => (
        <AccordionItem key={item.value} value={item.value}>
          <AccordionTrigger>{item.question}</AccordionTrigger>
          <AccordionContent>{item.answer}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  )
}

export const Default: Story = {
  render: () => <Questions />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const shipping = canvas.getByRole('button', {
      name: 'How long does shipping take?',
    })
    const returns = canvas.getByRole('button', {
      name: 'Can I return an item?',
    })
    await expect(shipping).toHaveAttribute('aria-expanded', 'false')
    await expect(shipping.closest('h3')).not.toBeNull()

    await userEvent.tab()
    await expect(shipping).toHaveFocus()
    await userEvent.keyboard('{Enter}')
    await expect(shipping).toHaveAttribute('aria-expanded', 'true')
    await waitFor(() =>
      expect(
        canvas.getByText('Orders arrive within 3 to 5 business days.'),
      ).toBeVisible(),
    )

    await userEvent.tab()
    await expect(returns).toHaveFocus()
    await userEvent.keyboard(' ')
    await expect(returns).toHaveAttribute('aria-expanded', 'true')
    await expect(shipping).toHaveAttribute('aria-expanded', 'false')

    await userEvent.keyboard(' ')
    await expect(returns).toHaveAttribute('aria-expanded', 'false')
    await waitFor(() =>
      expect(
        canvas.queryByText(
          'Yes, within 30 days of delivery, unused and in its box.',
        ),
      ).toBeNull(),
    )

    await userEvent.keyboard('{ArrowDown}')
    await expect(returns).toHaveFocus()
  },
}

export const Multiple: Story = {
  render: () => <Questions multiple />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const triggers = canvas.getAllByRole('button')
    await userEvent.tab()
    await userEvent.keyboard('{Enter}')
    await userEvent.tab()
    await userEvent.tab()
    await expect(triggers[2]).toHaveFocus()
    await userEvent.keyboard('{Enter}')
    await expect(triggers[0]).toHaveAttribute('aria-expanded', 'true')
    await expect(triggers[1]).toHaveAttribute('aria-expanded', 'false')
    await expect(triggers[2]).toHaveAttribute('aria-expanded', 'true')
  },
}

export const DefaultOpen: Story = {
  render: () => <Questions defaultValue={['returns']} />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(
      canvas.getByRole('button', { name: 'Can I return an item?' }),
    ).toHaveAttribute('aria-expanded', 'true')
    await expect(
      canvas.getByText(
        'Yes, within 30 days of delivery, unused and in its box.',
      ),
    ).toBeVisible()
  },
}

export const DisabledItem: Story = {
  render: () => (
    <Accordion className="max-w-lg">
      <AccordionItem value="plan">
        <AccordionTrigger>Your plan</AccordionTrigger>
        <AccordionContent>You are on the Pro plan.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="billing" disabled>
        <AccordionTrigger>Billing (owners only)</AccordionTrigger>
        <AccordionContent>Invoices and payment methods.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="members">
        <AccordionTrigger>Members</AccordionTrigger>
        <AccordionContent>12 members.</AccordionContent>
      </AccordionItem>
    </Accordion>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const billing = canvas.getByRole('button', {
      name: 'Billing (owners only)',
    })
    await expect(billing).toBeDisabled()
    await expect(getComputedStyle(billing).opacity).toBe('0.5')
    await userEvent.tab()
    await userEvent.tab()
    await expect(canvas.getByRole('button', { name: 'Members' })).toHaveFocus()
  },
}

export const LongContent: Story = {
  render: () => (
    <Accordion className="max-w-lg" defaultValue={['terms']}>
      <AccordionItem value="terms">
        <AccordionTrigger>
          What happens to my data when I close my account and stop paying for
          the service?
        </AccordionTrigger>
        <AccordionContent>
          <p>
            We keep your data for 30 days after the account is closed, so that
            you can come back. After that it is deleted from every server.
          </p>
          <p>
            Invoices are kept for seven years because the law requires it.{' '}
            <a href="#privacy">Read the privacy policy</a>.
          </p>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.tab()
    await expect(
      canvas.getByRole('button', { name: /close my account/ }),
    ).toHaveFocus()
    await userEvent.tab()
    await expect(
      canvas.getByRole('link', { name: 'Read the privacy policy' }),
    ).toHaveFocus()
  },
}
