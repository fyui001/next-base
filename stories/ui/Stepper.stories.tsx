import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { expect, fn, userEvent, within } from 'storybook/test'
import { Stepper, type StepperStep } from '@/components/ui/stepper'
import { StepperGuide } from './guides/StepperGuide'

const meta = {
  title: 'UI/Stepper',
  component: Stepper,
  parameters: { layout: 'padded' },
} satisfies Meta<typeof Stepper>

export default meta
type Story = StoryObj<typeof meta>

const STEPS: StepperStep[] = [
  { id: 'account', title: 'Account' },
  { id: 'profile', title: 'Profile' },
  { id: 'plan', title: 'Plan' },
  { id: 'review', title: 'Review' },
]

const DESCRIBED: StepperStep[] = [
  { id: 'cart', title: 'Cart', description: '3 items' },
  { id: 'shipping', title: 'Shipping', description: 'Address and date' },
  { id: 'payment', title: 'Payment', description: 'Card or bank transfer' },
  { id: 'done', title: 'Confirmation' },
]

export const Guidelines: Story = {
  args: { steps: STEPS, value: 'account' },
  parameters: { layout: 'fullscreen' },
  render: () => <StepperGuide />,
}

export const Default: Story = {
  args: { steps: STEPS, value: 'plan', 'aria-label': 'Sign-up progress' },
  render: (args) => (
    <div className="mx-auto max-w-lg">
      <Stepper {...args} />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const list = canvas.getByRole('list', { name: 'Sign-up progress' })
    const items = within(list).getAllByRole('listitem')
    await expect(items).toHaveLength(4)
    await expect(items[2]).toHaveAttribute('aria-current', 'step')
    await expect(items[0]).toHaveTextContent('Completed')
    await expect(items[2]).toHaveTextContent('Current step')
    await expect(items[3]).toHaveTextContent('Not started')
    await expect(canvas.queryByRole('button')).not.toBeInTheDocument()
  },
}

function Navigable({ onStepChange }: { onStepChange?: (id: string) => void }) {
  const [value, setValue] = useState('shipping')
  return (
    <div className="mx-auto max-w-lg">
      <Stepper
        aria-label="Checkout"
        steps={DESCRIBED.map((step) => ({
          ...step,
          disabled: step.id === 'done',
        }))}
        value={value}
        onStepChange={(id) => {
          setValue(id)
          onStepChange?.(id)
        }}
      />
    </div>
  )
}

export const Navigation: Story = {
  args: { steps: DESCRIBED, value: 'shipping', onStepChange: fn() },
  render: (args) => <Navigable onStepChange={args.onStepChange} />,
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement)
    const cart = canvas.getByRole('button', { name: /Cart/ })
    const shipping = canvas.getByRole('button', { name: /Shipping/ })
    const payment = canvas.getByRole('button', { name: /Payment/ })
    await expect(shipping).toHaveAttribute('aria-current', 'step')

    await userEvent.tab()
    await expect(cart).toHaveFocus()
    await userEvent.tab()
    await userEvent.tab()
    await expect(payment).toHaveFocus()
    await userEvent.keyboard('{Enter}')
    await expect(args.onStepChange).toHaveBeenLastCalledWith('payment')
    await expect(payment).toHaveAttribute('aria-current', 'step')
    await expect(shipping).not.toHaveAttribute('aria-current')

    await userEvent.tab({ shift: true })
    await userEvent.tab({ shift: true })
    await expect(cart).toHaveFocus()
    await userEvent.keyboard(' ')
    await expect(args.onStepChange).toHaveBeenLastCalledWith('cart')
    await expect(
      canvas.getByRole('button', { name: /Confirmation/ }),
    ).toBeDisabled()
  },
}

export const Vertical: Story = {
  args: {
    steps: DESCRIBED,
    value: 'payment',
    orientation: 'vertical',
    'aria-label': 'Checkout',
  },
  render: (args) => (
    <div className="w-72">
      <Stepper {...args} />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const list = canvas.getByRole('list', { name: 'Checkout' })
    await expect(list).toHaveAttribute('data-orientation', 'vertical')
    await expect(within(list).getAllByRole('listitem')[2]).toHaveAttribute(
      'aria-current',
      'step',
    )
  },
}

export const LongTitles: Story = {
  args: {
    steps: [
      { id: 'a', title: 'Upload your identity documents' },
      { id: 'b', title: 'Confirm the billing address' },
      { id: 'c', title: 'Choose how often you are paid' },
      { id: 'd', title: 'Sign the agreement' },
    ],
    value: 'b',
    'aria-label': 'Onboarding',
  },
  render: (args) => (
    <div className="mx-auto max-w-lg">
      <Stepper {...args} />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const list = within(canvasElement).getByRole('list', { name: 'Onboarding' })
    await expect(list.scrollWidth).toBeLessThanOrEqual(list.clientWidth)
  },
}

export const Japanese: Story = {
  args: {
    steps: [
      { id: 'input', title: '入力' },
      { id: 'confirm', title: '確認' },
      { id: 'done', title: '完了' },
    ],
    value: 'confirm',
    'aria-label': '申し込みの進み具合',
    labels: { complete: '済み', current: 'いまの手順', upcoming: 'まだ' },
  },
  render: (args) => (
    <div className="mx-auto max-w-sm">
      <Stepper {...args} />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const items = canvas.getAllByRole('listitem')
    await expect(items[0]).toHaveTextContent('済み')
    await expect(items[1]).toHaveTextContent('いまの手順')
    await expect(items[2]).toHaveTextContent('まだ')
  },
}
