import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { expect, fn, userEvent, waitFor, within } from 'storybook/test'
import { ExampleForm } from '@/components/forms/ExampleForm'
import type { SaveProfileResult } from '@/lib/profile'

const meta = {
  title: 'Forms/ExampleForm',
  component: ExampleForm,
  parameters: { layout: 'padded' },
  args: { onSave: fn(async (): Promise<SaveProfileResult> => ({ ok: true })) },
} satisfies Meta<typeof ExampleForm>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const ShowsErrorsOnSubmit: Story = {
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement)
    const name = canvas.getByRole('textbox', { name: 'Display name' })
    await userEvent.type(name, 'A')
    await userEvent.tab()
    await expect(name).toHaveAttribute('aria-invalid', 'false')

    await userEvent.click(canvas.getByRole('button', { name: 'Save profile' }))
    const summary = await canvas.findByRole('alert')
    await waitFor(() => expect(summary).toHaveFocus())
    await expect(
      within(summary).getByRole('heading', { name: 'There is a problem' }),
    ).toBeInTheDocument()
    await expect(name).toHaveAttribute('aria-invalid', 'true')
    await expect(name).toHaveAccessibleDescription(
      'Shown next to your comments. Display name must be 2 characters or more',
    )
    await expect(args.onSave).not.toHaveBeenCalled()

    await userEvent.click(
      within(summary).getByRole('link', { name: 'Enter an email address' }),
    )
    const email = canvas.getByRole('textbox', { name: 'Email' })
    await expect(email).toHaveFocus()

    await userEvent.type(name, 'nna')
    await waitFor(() => expect(name).toHaveAttribute('aria-invalid', 'false'))
    await expect(
      within(summary).queryByText('Display name must be 2 characters or more'),
    ).not.toBeInTheDocument()
  },
}

export const ShowsServerErrors: Story = {
  args: {
    onSave: fn(async (): Promise<SaveProfileResult> => ({
      ok: false,
      errors: {
        email: 'That email address is already in use. Enter a different one',
      },
    })),
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement)
    await userEvent.type(
      canvas.getByRole('textbox', { name: 'Display name' }),
      'Anna',
    )
    await userEvent.type(
      canvas.getByRole('textbox', { name: 'Email' }),
      'anna@example.com',
    )
    await userEvent.click(canvas.getByRole('button', { name: 'Save profile' }))
    const summary = await canvas.findByRole('alert')
    await waitFor(() => expect(summary).toHaveFocus())
    await expect(args.onSave).toHaveBeenCalledOnce()
    await expect(
      within(summary).getByRole('link', {
        name: 'That email address is already in use. Enter a different one',
      }),
    ).toBeInTheDocument()
    await expect(canvas.getByRole('textbox', { name: 'Email' })).toHaveValue(
      'anna@example.com',
    )
  },
}

export const DisablesSaveWhileSaving: Story = {
  args: { onSave: fn(() => new Promise<SaveProfileResult>(() => {})) },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement)
    await userEvent.type(
      canvas.getByRole('textbox', { name: 'Display name' }),
      'Anna',
    )
    await userEvent.type(
      canvas.getByRole('textbox', { name: 'Email' }),
      'anna@example.com',
    )
    const save = canvas.getByRole('button', { name: 'Save profile' })
    await userEvent.click(save)
    await waitFor(() => expect(save).toBeDisabled())
    await userEvent.type(
      canvas.getByRole('textbox', { name: 'Email' }),
      '{Enter}',
    )
    await expect(args.onSave).toHaveBeenCalledOnce()
  },
}
