'use client'

import { ServiceProblem } from '@/components/states/ServiceProblem'

export default function AppError({ retry }: { retry: () => void }) {
  return (
    <div className="p-6">
      <ServiceProblem onRetry={retry} />
    </div>
  )
}
