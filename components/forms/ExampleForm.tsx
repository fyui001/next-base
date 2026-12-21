'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { Controller, useForm } from 'react-hook-form'
import { z } from 'zod'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from '@/components/ui/field'
import { Input } from '@/components/ui/input'

const formSchema = z.object({
  username: z
    .string()
    .min(2, { message: 'Username must be at least 2 characters.' }),
  email: z.email({ message: 'Enter a valid email address.' }),
})

export type ExampleFormValues = z.infer<typeof formSchema>

interface ExampleFormProps {
  onSubmit?: (values: ExampleFormValues) => void
}

export function ExampleForm({ onSubmit }: ExampleFormProps) {
  const form = useForm<ExampleFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: { username: '', email: '' },
  })

  function handleSubmit(values: ExampleFormValues) {
    onSubmit?.(values)
    toast.success('Profile saved', { description: values.username })
  }

  return (
    <form onSubmit={form.handleSubmit(handleSubmit)} className="w-80">
      <FieldGroup>
        <Controller
          control={form.control}
          name="username"
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="example-form-username">Username</FieldLabel>
              <Input
                {...field}
                id="example-form-username"
                placeholder="your-handle"
                aria-invalid={fieldState.invalid}
              />
              <FieldDescription>
                This is your public display name.
              </FieldDescription>
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />
        <Controller
          control={form.control}
          name="email"
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="example-form-email">Email</FieldLabel>
              <Input
                {...field}
                id="example-form-email"
                type="email"
                placeholder="you@example.com"
                aria-invalid={fieldState.invalid}
              />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />
        <Field orientation="horizontal">
          <Button type="submit">Save</Button>
        </Field>
      </FieldGroup>
    </form>
  )
}
