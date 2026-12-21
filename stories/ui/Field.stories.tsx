import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { Button } from '@/components/ui/button'
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { FieldGuide } from './guides/FieldGuide'

const meta = {
  title: 'UI/Field',
  component: Field,
  parameters: { layout: 'centered' },
} satisfies Meta<typeof Field>

export default meta
type Story = StoryObj<typeof meta>

function UsernameForm() {
  const [username, setUsername] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const invalid = submitted && username.trim().length < 2

  return (
    <form
      noValidate
      className="w-80"
      onSubmit={(event) => {
        event.preventDefault()
        setSubmitted(true)
      }}
    >
      <FieldGroup>
        <Field data-invalid={invalid}>
          <FieldLabel htmlFor="field-story-username">Username</FieldLabel>
          <Input
            id="field-story-username"
            value={username}
            onChange={(event) => setUsername(event.target.value)}
            placeholder="your-handle"
            aria-invalid={invalid}
          />
          <FieldDescription>This is your public display name.</FieldDescription>
          {invalid && <FieldError>Use at least 2 characters.</FieldError>}
        </Field>
        <Field orientation="horizontal">
          <Button type="submit">Save</Button>
        </Field>
      </FieldGroup>
    </form>
  )
}

export const Guidelines: Story = {
  parameters: { layout: 'fullscreen' },
  render: () => <FieldGuide />,
}

export const Default: Story = {
  render: () => <UsernameForm />,
}
