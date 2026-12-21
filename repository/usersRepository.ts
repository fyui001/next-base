import type { DataSource, ListQuery, Page } from '@/lib/data-source'
import type { ListConfig } from '@/lib/listQuery'

export type UserRole = 'Admin' | 'Editor' | 'Viewer'
export type UserStatus = 'active' | 'invited' | 'suspended'

export interface User {
  id: string
  name: string
  email: string
  role: UserRole
  status: UserStatus
  createdAt: string
}

const COLLECTION = 'users'

export const USER_LIST: ListConfig = {
  defaultSort: { sortKey: 'name', sortDirection: 'asc' },
  sortFields: ['name', 'role', 'status', 'createdAt'],
  filterKeys: ['name'],
}

export function listUsers(
  dataSource: DataSource,
  query: ListQuery,
): Promise<Page<User>> {
  return dataSource.list<User>(COLLECTION, query)
}

export function getUser(
  dataSource: DataSource,
  id: string,
): Promise<User | null> {
  return dataSource.find<User>(COLLECTION, id)
}

export function countUsers(
  dataSource: DataSource,
  where?: Partial<Pick<User, 'role' | 'status'>>,
): Promise<number> {
  return dataSource.count(COLLECTION, where)
}

export function setUserStatus(
  dataSource: DataSource,
  id: string,
  status: UserStatus,
): Promise<User | null> {
  return dataSource.update<User>(COLLECTION, id, { status })
}

export function deleteUser(
  dataSource: DataSource,
  id: string,
): Promise<boolean> {
  return dataSource.remove(COLLECTION, id)
}

export async function isEmailInUse(
  dataSource: DataSource,
  email: string,
): Promise<boolean> {
  return (await dataSource.count(COLLECTION, { email })) > 0
}
