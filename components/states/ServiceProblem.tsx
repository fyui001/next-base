import { Button } from '@/components/ui/button'

export function ServiceProblem({
  onRetry,
  labels = {
    title: 'Sorry, there is a problem with the service',
    body: 'Try again later.',
    retry: 'Try again',
  },
}: {
  onRetry?: () => void
  labels?: { title: string; body: string; retry: string }
}) {
  return (
    <section className="flex max-w-xl flex-col items-start gap-4">
      <h1 className="font-heading text-2xl font-medium">{labels.title}</h1>
      <p className="text-base">{labels.body}</p>
      {onRetry && (
        <Button variant="outline" onClick={onRetry}>
          {labels.retry}
        </Button>
      )}
    </section>
  )
}
