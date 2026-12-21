import type { Metadata } from 'next'
import { cookies } from 'next/headers'
import UsersListPage from '@/components/page-component/UsersListPage'
import { dataSource } from '@/lib/dataSource'
import {
  PER_PAGE_COOKIE,
  fromRecord,
  parsePerPage,
  readListParams,
} from '@/lib/listQuery'
import { USER_LIST, listUsers } from '@/repository/usersRepository'

export const metadata: Metadata = { title: 'Users' }

export default async function UsersPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>
}) {
  const [params, cookieStore] = await Promise.all([searchParams, cookies()])
  const { page, sort, filters } = readListParams(fromRecord(params), USER_LIST)
  const data = await listUsers(dataSource, {
    page,
    perPage: parsePerPage(cookieStore.get(PER_PAGE_COOKIE)?.value),
    sort,
    filters,
  })

  return <UsersListPage data={data} />
}
