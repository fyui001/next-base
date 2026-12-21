import { z } from 'zod'

export const profileSchema = z.object({
  displayName: z
    .string()
    .trim()
    .min(1, { message: 'Enter a display name' })
    .min(2, { message: 'Display name must be 2 characters or more' })
    .max(40, { message: 'Display name must be 40 characters or fewer' }),
  email: z
    .string()
    .trim()
    .min(1, { message: 'Enter an email address' })
    .pipe(
      z.email({
        message:
          'Enter an email address in the correct format, like name@example.com',
      }),
    ),
  bio: z
    .string()
    .trim()
    .max(160, { message: 'Bio must be 160 characters or fewer' }),
})

export type ProfileValues = z.infer<typeof profileSchema>

export type ProfileErrors = Partial<Record<keyof ProfileValues, string>>

export type SaveProfileResult =
  { ok: true } | { ok: false; errors: ProfileErrors }

export function firstErrors(error: z.ZodError<ProfileValues>): ProfileErrors {
  const { fieldErrors } = z.flattenError(error)
  return Object.fromEntries(
    Object.entries(fieldErrors).map(([name, messages]) => [
      name,
      messages?.[0],
    ]),
  )
}
