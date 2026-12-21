import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { expect, userEvent, within } from 'storybook/test'
import { Label } from '@/components/ui/label'
import { NumberField } from '@/components/ui/number-field'
import { NumberFieldGuide } from './guides/NumberFieldGuide'

const meta = {
  title: 'UI/NumberField',
  component: NumberField,
  parameters: { layout: 'centered' },
} satisfies Meta<typeof NumberField>

export default meta
type Story = StoryObj<typeof meta>

export const Guidelines: Story = {
  parameters: { layout: 'fullscreen' },
  render: () => <NumberFieldGuide />,
}

export const Default: Story = {
  render: () => (
    <div className="grid w-48 gap-2">
      <Label htmlFor="seats">Seats</Label>
      <NumberField id="seats" defaultValue={3} min={1} max={10} />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const input = canvas.getByRole('textbox', { name: 'Seats' })
    await expect(input).toHaveValue('3')

    await userEvent.tab()
    await expect(input).toHaveFocus()
    await userEvent.keyboard('{ArrowUp}')
    await expect(input).toHaveValue('4')
    await userEvent.keyboard('{ArrowDown}{ArrowDown}')
    await expect(input).toHaveValue('2')
    await userEvent.keyboard('{Shift>}{ArrowUp}{/Shift}')
    await expect(input).toHaveValue('10')
    await expect(
      canvas.getByRole('button', { name: 'Increase' }),
    ).toBeDisabled()
    await userEvent.keyboard('{Home}')
    await expect(input).toHaveValue('1')
    await expect(
      canvas.getByRole('button', { name: 'Decrease' }),
    ).toBeDisabled()
  },
}

export const Step: Story = {
  render: () => (
    <div className="grid w-48 gap-2">
      <Label htmlFor="weight">Weight (kg)</Label>
      <NumberField id="weight" defaultValue={2.5} min={0} step={0.5} />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const input = canvas.getByRole('textbox', { name: 'Weight (kg)' })
    input.focus()
    await userEvent.keyboard('{ArrowUp}')
    await expect(input).toHaveValue('3')
  },
}

export const Currency: Story = {
  render: () => (
    <div className="grid w-56 gap-2">
      <Label htmlFor="price">Price</Label>
      <NumberField
        id="price"
        defaultValue={1200}
        min={0}
        step={100}
        format={{ style: 'currency', currency: 'JPY' }}
        locale="ja-JP"
        labels={{ decrement: '100 円減らす', increment: '100 円増やす' }}
      />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const input = canvas.getByRole('textbox', { name: 'Price' })
    await expect(input).toHaveValue('￥1,200')
    input.focus()
    await userEvent.keyboard('{ArrowUp}')
    await expect(input).toHaveValue('￥1,300')
    await expect(
      canvas.getByRole('button', { name: '100 円増やす' }),
    ).toBeInTheDocument()
  },
}

export const Percent: Story = {
  render: () => (
    <div className="grid w-48 gap-2">
      <Label htmlFor="discount">Discount</Label>
      <NumberField
        id="discount"
        defaultValue={0.15}
        min={0}
        max={1}
        step={0.05}
        format={{ style: 'percent' }}
        locale="en-US"
      />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const input = canvas.getByRole('textbox', { name: 'Discount' })
    await expect(input).toHaveValue('15%')
    input.focus()
    await userEvent.keyboard('{ArrowUp}')
    await expect(input).toHaveValue('20%')
  },
}

export const Typing: Story = {
  render: () => (
    <div className="grid w-48 gap-2">
      <Label htmlFor="count">Count</Label>
      <NumberField id="count" min={0} max={99} placeholder="0" />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const input = canvas.getByRole('textbox', { name: 'Count' })
    await userEvent.click(input)
    await userEvent.keyboard('250')
    await userEvent.tab()
    await expect(input).toHaveValue('99')
  },
}

export const Disabled: Story = {
  render: () => (
    <div className="grid w-48 gap-2">
      <Label htmlFor="disabled-seats">Seats</Label>
      <NumberField id="disabled-seats" defaultValue={3} disabled />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByRole('textbox', { name: 'Seats' })).toBeDisabled()
  },
}

export const Invalid: Story = {
  render: () => (
    <div className="grid w-48 gap-2">
      <Label htmlFor="invalid-seats">Seats</Label>
      <NumberField
        id="invalid-seats"
        aria-invalid
        aria-describedby="invalid-seats-error"
      />
      <p id="invalid-seats-error" className="text-sm text-destructive">
        Enter the number of seats.
      </p>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const input = canvas.getByRole('textbox', { name: 'Seats' })
    await expect(input).toHaveAttribute('aria-invalid', 'true')
    await expect(input).toHaveAccessibleDescription(
      'Enter the number of seats.',
    )
  },
}
