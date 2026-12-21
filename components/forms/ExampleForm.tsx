'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { Controller, useForm, type FieldPath } from 'react-hook-form'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { ErrorSummary } from '@/components/ui/error-summary'
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { Spinner } from '@/components/ui/spinner'
import { Textarea } from '@/components/ui/textarea'
import {
  profileSchema,
  type ProfileValues,
  type SaveProfileResult,
} from '@/lib/profile'

const FIELD_IDS: Record<FieldPath<ProfileValues>, string> = {
  displayName: 'profile-display-name',
  email: 'profile-email',
  bio: 'profile-bio',
}

const FIELDS = Object.keys(FIELD_IDS) as FieldPath<ProfileValues>[]

function describedBy(...ids: (string | false | undefined)[]) {
  return ids.filter(Boolean).join(' ') || undefined
}

export function ExampleForm({
  onSave,
}: {
  onSave: (values: ProfileValues) => Promise<SaveProfileResult>
}) {
  const form = useForm<ProfileValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: { displayName: '', email: '', bio: '' },
    shouldFocusError: false,
  })
  const { errors, submitCount, isSubmitting } = form.formState

  async function save(values: ProfileValues) {
    const result = await onSave(values)
    if (result.ok) {
      toast.success('Profile saved')
      return
    }
    for (const name of FIELDS) {
      const message = result.errors[name]
      if (message) form.setError(name, { type: 'server', message })
    }
  }

  const summary = FIELDS.flatMap((name) => {
    const message = errors[name]?.message
    return message ? [{ fieldId: FIELD_IDS[name], message }] : []
  })

  function control(name: FieldPath<ProfileValues>, hint?: boolean) {
    const id = FIELD_IDS[name]
    const invalid = Boolean(errors[name])
    return {
      id,
      'aria-invalid': invalid,
      'aria-describedby': describedBy(
        hint && `${id}-hint`,
        invalid && `${id}-error`,
      ),
    }
  }

  return (
    <form
      noValidate
      onSubmit={form.handleSubmit(save)}
      className="flex w-full max-w-md flex-col gap-6"
    >
      <ErrorSummary key={submitCount} errors={summary} />
      <FieldGroup>
        <Controller
          control={form.control}
          name="displayName"
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor={FIELD_IDS.displayName}>
                Display name
              </FieldLabel>
              <Input
                {...field}
                {...control('displayName', true)}
                autoComplete="nickname"
              />
              <FieldDescription id={`${FIELD_IDS.displayName}-hint`}>
                Shown next to your comments.
              </FieldDescription>
              <FieldError
                id={`${FIELD_IDS.displayName}-error`}
                errors={[fieldState.error]}
              />
            </Field>
          )}
        />
        <Controller
          control={form.control}
          name="email"
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor={FIELD_IDS.email}>Email</FieldLabel>
              <Input
                {...field}
                {...control('email')}
                type="email"
                autoComplete="email"
                spellCheck={false}
              />
              <FieldError
                id={`${FIELD_IDS.email}-error`}
                errors={[fieldState.error]}
              />
            </Field>
          )}
        />
        <Controller
          control={form.control}
          name="bio"
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor={FIELD_IDS.bio}>
                Bio
                <span className="font-normal text-muted-foreground">
                  (optional)
                </span>
              </FieldLabel>
              <Textarea {...field} {...control('bio', true)} />
              <FieldDescription id={`${FIELD_IDS.bio}-hint`}>
                Up to 160 characters.
              </FieldDescription>
              <FieldError
                id={`${FIELD_IDS.bio}-error`}
                errors={[fieldState.error]}
              />
            </Field>
          )}
        />
      </FieldGroup>
      <div>
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting && <Spinner aria-hidden="true" />}
          Save profile
        </Button>
      </div>
    </form>
  )
}
