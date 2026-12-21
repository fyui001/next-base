import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import UserDetailPage from '@/components/page-component/UserDetailPage'
import { dataSource } from '@/lib/dataSource'
import { getUser } from '@/repository/usersRepository'
import { changeUserStatus, removeUser } from '../actions'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>
}): Promise<Metadata> {
  const user = await getUser(dataSource, (await params).id)
  return { title: user?.name ?? 'Page not found' }
}

export default async function UserPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const user = await getUser(dataSource, (await params).id)
  if (!user) notFound()

  return (
    <UserDetailPage
      user={user}
      onChangeStatus={changeUserStatus}
      onDelete={removeUser}
    />
  )
}
