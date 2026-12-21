import type { Metadata } from 'next'
import { PageNotFound } from '@/components/states/PageNotFound'

export const metadata: Metadata = { title: 'Page not found' }

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-dvh max-w-4xl items-center p-6">
      <PageNotFound />
    </main>
  )
}
