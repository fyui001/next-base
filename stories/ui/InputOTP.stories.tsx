import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { expect, userEvent, waitFor, within } from 'storybook/test'
import { REGEXP_ONLY_DIGITS, REGEXP_ONLY_DIGITS_AND_CHARS } from 'input-otp'
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from '@/components/ui/field'
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot,
} from '@/components/ui/input-otp'
import { InputOTPGuide } from './guides/InputOTPGuide'

const meta = {
  title: 'UI/InputOTP',
  parameters: { layout: 'centered' },
} satisfies Meta

export default meta
type Story = StoryObj

export const Guidelines: Story = {
  parameters: { layout: 'fullscreen' },
  render: () => <InputOTPGuide />,
}

function SixDigits({
  invalid = false,
  disabled = false,
}: {
  invalid?: boolean
  disabled?: boolean
}) {
  const [value, setValue] = useState('')
  return (
    <Field data-invalid={invalid || undefined} className="w-fit">
      <FieldLabel htmlFor="otp">Verification code</FieldLabel>
      <FieldDescription id="otp-hint">
        Enter the 6-digit code sent to your phone.
      </FieldDescription>
      <InputOTP
        id="otp"
        maxLength={6}
        pattern={REGEXP_ONLY_DIGITS}
        value={value}
        onChange={setValue}
        disabled={disabled}
        aria-describedby="otp-hint"
        aria-invalid={invalid || undefined}
      >
        <InputOTPGroup>
          <InputOTPSlot index={0} aria-invalid={invalid || undefined} />
          <InputOTPSlot index={1} aria-invalid={invalid || undefined} />
          <InputOTPSlot index={2} aria-invalid={invalid || undefined} />
        </InputOTPGroup>
        <InputOTPSeparator />
        <InputOTPGroup>
          <InputOTPSlot index={3} aria-invalid={invalid || undefined} />
          <InputOTPSlot index={4} aria-invalid={invalid || undefined} />
          <InputOTPSlot index={5} aria-invalid={invalid || undefined} />
        </InputOTPGroup>
      </InputOTP>
      {invalid && <FieldError>The code is not correct.</FieldError>}
      <output data-testid="value" className="sr-only">
        {value}
      </output>
    </Field>
  )
}

export const Default: Story = {
  render: () => <SixDigits />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const input = canvas.getByRole('textbox', { name: 'Verification code' })
    await expect(input).toHaveAttribute('autocomplete', 'one-time-code')
    await expect(input).toHaveAttribute('inputmode', 'numeric')
    await expect(input).toHaveAccessibleDescription(
      'Enter the 6-digit code sent to your phone.',
    )
    await userEvent.tab()
    await expect(input).toHaveFocus()
    await userEvent.keyboard('12a3')
    await waitFor(() => expect(input).toHaveValue('123'))
    await userEvent.keyboard('{Backspace}')
    await waitFor(() => expect(input).toHaveValue('12'))
    await userEvent.keyboard('3456')
    await waitFor(() => expect(input).toHaveValue('123456'))
    const slots = canvasElement.querySelectorAll('[data-slot=input-otp-slot]')
    await expect(slots[5]).toHaveTextContent('6')
    await userEvent.keyboard('7')
    await waitFor(() => expect(input).toHaveValue('123457'))
  },
}

export const Paste: Story = {
  render: () => <SixDigits />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const input = canvas.getByRole('textbox', { name: 'Verification code' })
    await userEvent.click(input)
    await userEvent.paste('987654')
    await waitFor(() => expect(input).toHaveValue('987654'))
    await expect(canvas.getByTestId('value')).toHaveTextContent('987654')
  },
}

export const Invalid: Story = {
  render: () => <SixDigits invalid />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const input = canvas.getByRole('textbox', { name: 'Verification code' })
    await expect(input).toHaveAttribute('aria-invalid', 'true')
    await expect(canvas.getByText('The code is not correct.')).toBeVisible()
  },
}

export const Disabled: Story = {
  render: () => <SixDigits disabled />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(
      canvas.getByRole('textbox', { name: 'Verification code' }),
    ).toBeDisabled()
  },
}

function RecoveryCode() {
  const [value, setValue] = useState('')
  return (
    <Field className="w-fit">
      <FieldLabel htmlFor="recovery">Recovery code</FieldLabel>
      <InputOTP
        id="recovery"
        maxLength={4}
        pattern={REGEXP_ONLY_DIGITS_AND_CHARS}
        inputMode="text"
        value={value}
        onChange={setValue}
      >
        <InputOTPGroup>
          <InputOTPSlot index={0} />
          <InputOTPSlot index={1} />
          <InputOTPSlot index={2} />
          <InputOTPSlot index={3} />
        </InputOTPGroup>
      </InputOTP>
    </Field>
  )
}

export const Letters: Story = {
  render: () => <RecoveryCode />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const input = canvas.getByRole('textbox', { name: 'Recovery code' })
    await userEvent.tab()
    await userEvent.keyboard('a1-B')
    await waitFor(() => expect(input).toHaveValue('a1B'))
  },
}
