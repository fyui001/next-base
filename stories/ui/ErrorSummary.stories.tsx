import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { expect, userEvent, within } from 'storybook/test'
import { ErrorSummary } from '@/components/ui/error-summary'
import { Field, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { ErrorSummaryGuide } from './guides/ErrorSummaryGuide'

const ERRORS = [
  { fieldId: 'summary-name', message: 'Enter a display name' },
  {
    fieldId: 'summary-email',
    message:
      'Enter an email address in the correct format, like name@example.com',
  },
]

const meta = {
  title: 'UI/ErrorSummary',
  component: ErrorSummary,
  parameters: { layout: 'padded' },
  args: { errors: ERRORS },
} satisfies Meta<typeof ErrorSummary>

export default meta
type Story = StoryObj<typeof meta>

export const Guidelines: Story = {
  parameters: { layout: 'fullscreen' },
  render: () => <ErrorSummaryGuide />,
}

export const Default: Story = {
  render: (args) => (
    <div className="flex max-w-md flex-col gap-6">
      <ErrorSummary {...args} />
      <Field data-invalid>
        <FieldLabel htmlFor="summary-name">Display name</FieldLabel>
        <Input id="summary-name" aria-invalid />
      </Field>
      <Field data-invalid>
        <FieldLabel htmlFor="summary-email">Email</FieldLabel>
        <Input id="summary-email" type="email" aria-invalid />
      </Field>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const summary = canvas.getByRole('alert')
    await expect(summary).toHaveFocus()
    await expect(
      within(summary).getByRole('heading', { level: 2 }),
    ).toHaveTextContent('There is a problem')

    await userEvent.tab()
    await expect(
      within(summary).getByRole('link', { name: 'Enter a display name' }),
    ).toHaveFocus()
    await userEvent.keyboard('{Enter}')
    await expect(
      canvas.getByRole('textbox', { name: 'Display name' }),
    ).toHaveFocus()
  },
}

export const OwnHeading: Story = {
  args: {
    title: '問題があります',
    errors: [{ fieldId: 'summary-name', message: '表示名を入力してください' }],
  },
}

export const NoErrors: Story = {
  args: { errors: [] },
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).queryByRole('alert')).toBeNull()
  },
}
