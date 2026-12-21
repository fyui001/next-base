'use server'

import { dataSource } from '@/lib/dataSource'
import {
  firstErrors,
  profileSchema,
  type ProfileValues,
  type SaveProfileResult,
} from '@/lib/profile'
import { isEmailInUse } from '@/repository/usersRepository'

export async function saveProfile(
  values: ProfileValues,
): Promise<SaveProfileResult> {
  const parsed = profileSchema.safeParse(values)
  if (!parsed.success) {
    return { ok: false, errors: firstErrors(parsed.error) }
  }
  if (await isEmailInUse(dataSource, parsed.data.email)) {
    return {
      ok: false,
      errors: {
        email: 'That email address is already in use. Enter a different one',
      },
    }
  }
  return { ok: true }
}
