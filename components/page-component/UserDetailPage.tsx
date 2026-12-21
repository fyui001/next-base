'use client'

import { useTransition } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { toast } from 'sonner'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog'
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Spinner } from '@/components/ui/spinner'
import { UserStatusBadge } from '@/components/users/UserStatusBadge'
import { formatDate } from '@/lib/format'
import type { User, UserStatus } from '@/repository/usersRepository'

const FAILED = 'Sorry, the change could not be saved. Try again later.'

export default function UserDetailPage({
  user,
  onChangeStatus,
  onDelete,
}: {
  user: User
  onChangeStatus: (id: string, status: UserStatus) => Promise<boolean>
  onDelete: (id: string) => Promise<boolean>
}) {
  const router = useRouter()
  const [pending, startTransition] = useTransition()
  const suspended = user.status === 'suspended'

  function changeStatus(to: UserStatus, done: string) {
    const from = user.status
    startTransition(async () => {
      if (!(await onChangeStatus(user.id, to))) {
        toast.error(FAILED)
        return
      }
      toast.success(done, {
        duration: Infinity,
        closeButton: true,
        action: {
          label: 'Undo',
          onClick: () =>
            startTransition(async () => {
              if (await onChangeStatus(user.id, from)) {
                toast.success(`${user.name} is ${from} again`)
              } else {
                toast.error(FAILED)
              }
            }),
        },
      })
    })
  }

  function remove() {
    startTransition(async () => {
      if (!(await onDelete(user.id))) {
        toast.error(FAILED)
        return
      }
      toast.success(`${user.name} was deleted`)
      router.push('/users')
    })
  }

  const details: { term: string; value: React.ReactNode }[] = [
    { term: 'Name', value: user.name },
    { term: 'Email', value: user.email },
    { term: 'Role', value: user.role },
    { term: 'Status', value: <UserStatusBadge status={user.status} /> },
    { term: 'Created', value: formatDate(user.createdAt) },
  ]

  return (
    <div className="flex h-full flex-col gap-6 overflow-y-auto p-6">
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink render={<Link href="/users" />}>
              Users
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>{user.name}</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <Card className="max-w-3xl">
        <CardHeader>
          <CardTitle>
            <h2>{user.name}</h2>
          </CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-6">
          <dl>
            {details.map((detail) => (
              <div
                key={detail.term}
                className="grid gap-1 border-b py-3 first:pt-0 last:border-b-0 sm:grid-cols-3 sm:gap-4"
              >
                <dt className="text-sm font-medium">{detail.term}</dt>
                <dd className="text-sm sm:col-span-2">{detail.value}</dd>
              </div>
            ))}
          </dl>

          <div className="flex flex-wrap gap-2">
            <Button
              variant="outline"
              disabled={pending}
              onClick={() =>
                suspended
                  ? changeStatus('active', `${user.name} was restored`)
                  : changeStatus('suspended', `${user.name} was suspended`)
              }
            >
              {pending && <Spinner aria-hidden="true" />}
              {suspended ? 'Restore user' : 'Suspend user'}
            </Button>

            <AlertDialog>
              <AlertDialogTrigger
                render={<Button variant="destructive" disabled={pending} />}
              >
                Delete user
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Delete user</AlertDialogTitle>
                  <AlertDialogDescription>
                    {user.name} will be deleted. This cannot be undone.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction variant="destructive" onClick={remove}>
                    Delete user
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
