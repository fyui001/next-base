import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { expect, userEvent, within } from 'storybook/test'
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from '@/components/ui/field'
import {
  NativeSelect,
  NativeSelectOptGroup,
  NativeSelectOption,
} from '@/components/ui/native-select'
import { NativeSelectGuide } from './guides/NativeSelectGuide'

const meta = {
  title: 'UI/NativeSelect',
  component: NativeSelect,
  parameters: { layout: 'centered' },
} satisfies Meta<typeof NativeSelect>

export default meta
type Story = StoryObj<typeof meta>

export const Guidelines: Story = {
  parameters: { layout: 'fullscreen' },
  render: () => <NativeSelectGuide />,
}

export const Default: Story = {
  render: () => (
    <Field className="w-64">
      <FieldLabel htmlFor="role">Role</FieldLabel>
      <NativeSelect id="role" name="role" defaultValue="editor">
        <NativeSelectOption value="admin">Admin</NativeSelectOption>
        <NativeSelectOption value="editor">Editor</NativeSelectOption>
        <NativeSelectOption value="viewer">Viewer</NativeSelectOption>
      </NativeSelect>
    </Field>
  ),
  play: async ({ canvasElement }) => {
    const select = within(canvasElement).getByRole('combobox', {
      name: 'Role',
    })
    await expect(select).toHaveValue('editor')

    await userEvent.tab()
    await expect(select).toHaveFocus()
    await userEvent.selectOptions(select, 'viewer')
    await expect(select).toHaveValue('viewer')
  },
}

export const Placeholder: Story = {
  render: () => (
    <Field className="w-64">
      <FieldLabel htmlFor="country">Country</FieldLabel>
      <NativeSelect id="country" defaultValue="" required>
        <NativeSelectOption value="" disabled>
          Choose a country
        </NativeSelectOption>
        <NativeSelectOption value="jp">Japan</NativeSelectOption>
        <NativeSelectOption value="de">Germany</NativeSelectOption>
        <NativeSelectOption value="fr">France</NativeSelectOption>
      </NativeSelect>
    </Field>
  ),
  play: async ({ canvasElement }) => {
    const select = within(canvasElement).getByRole('combobox', {
      name: 'Country',
    })
    await expect(select).toHaveValue('')
    await expect(select).toBeInvalid()
    await userEvent.selectOptions(select, 'de')
    await expect(select).toHaveValue('de')
    await expect(select).toBeValid()
  },
}

export const Groups: Story = {
  render: () => (
    <Field className="w-64">
      <FieldLabel htmlFor="office">Office</FieldLabel>
      <NativeSelect id="office" defaultValue="tokyo">
        <NativeSelectOptGroup label="Japan">
          <NativeSelectOption value="tokyo">Tokyo</NativeSelectOption>
          <NativeSelectOption value="osaka">Osaka</NativeSelectOption>
        </NativeSelectOptGroup>
        <NativeSelectOptGroup label="Europe">
          <NativeSelectOption value="berlin">Berlin</NativeSelectOption>
          <NativeSelectOption value="paris">Paris</NativeSelectOption>
        </NativeSelectOptGroup>
      </NativeSelect>
    </Field>
  ),
  play: async ({ canvasElement }) => {
    const select = within(canvasElement).getByRole('combobox', {
      name: 'Office',
    })
    await expect(within(select).getAllByRole('group')).toHaveLength(2)
    await expect(within(select).getAllByRole('option')).toHaveLength(4)
  },
}

export const Small: Story = {
  render: () => (
    <NativeSelect size="sm" aria-label="Rows per page" defaultValue="20">
      <NativeSelectOption value="10">10</NativeSelectOption>
      <NativeSelectOption value="20">20</NativeSelectOption>
      <NativeSelectOption value="50">50</NativeSelectOption>
    </NativeSelect>
  ),
  play: async ({ canvasElement }) => {
    const select = within(canvasElement).getByRole('combobox', {
      name: 'Rows per page',
    })
    await expect(select).toHaveAttribute('data-size', 'sm')
    await expect(select.getBoundingClientRect().height).toBe(28)
  },
}

export const Invalid: Story = {
  render: () => (
    <Field data-invalid className="w-64">
      <FieldLabel htmlFor="plan">Plan</FieldLabel>
      <NativeSelect
        id="plan"
        defaultValue=""
        aria-invalid
        aria-describedby="plan-error"
      >
        <NativeSelectOption value="">Choose a plan</NativeSelectOption>
        <NativeSelectOption value="free">Free</NativeSelectOption>
        <NativeSelectOption value="pro">Pro</NativeSelectOption>
      </NativeSelect>
      <FieldError id="plan-error">Choose a plan to continue.</FieldError>
    </Field>
  ),
  play: async ({ canvasElement }) => {
    const select = within(canvasElement).getByRole('combobox', {
      name: 'Plan',
    })
    await expect(select).toHaveAttribute('aria-invalid', 'true')
    await expect(select).toHaveAccessibleDescription(
      'Choose a plan to continue.',
    )
  },
}

export const Disabled: Story = {
  render: () => (
    <Field className="w-64">
      <FieldLabel htmlFor="region">Region</FieldLabel>
      <NativeSelect id="region" disabled defaultValue="ap">
        <NativeSelectOption value="ap">Asia Pacific</NativeSelectOption>
      </NativeSelect>
      <FieldDescription>Set by your organization.</FieldDescription>
    </Field>
  ),
  play: async ({ canvasElement }) => {
    await expect(
      within(canvasElement).getByRole('combobox', { name: 'Region' }),
    ).toBeDisabled()
  },
}

export const LongOption: Story = {
  render: () => (
    <Field className="w-64">
      <FieldLabel htmlFor="team">Team</FieldLabel>
      <NativeSelect id="team" className="w-full" defaultValue="platform">
        <NativeSelectOption value="platform">
          Platform engineering and developer experience
        </NativeSelectOption>
        <NativeSelectOption value="design">Design</NativeSelectOption>
      </NativeSelect>
    </Field>
  ),
  play: async ({ canvasElement }) => {
    const select = within(canvasElement).getByRole('combobox', {
      name: 'Team',
    })
    await expect(select.getBoundingClientRect().width).toBeLessThanOrEqual(256)
  },
}
