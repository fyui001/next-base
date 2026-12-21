'use server'

import { revalidatePath } from 'next/cache'
import { z } from 'zod'
import { dataSource } from '@/lib/dataSource'
import {
  deleteUser,
  setUserStatus,
  type UserStatus,
} from '@/repository/usersRepository'

const statusSchema = z.enum(['active', 'invited', 'suspended'])

export async function changeUserStatus(
  id: string,
  status: UserStatus,
): Promise<boolean> {
  const updated = await setUserStatus(
    dataSource,
    id,
    statusSchema.parse(status),
  )
  revalidatePath('/users', 'layout')
  return updated !== null
}

export async function removeUser(id: string): Promise<boolean> {
  return deleteUser(dataSource, id)
}
