import Link from 'next/link'

export function PageNotFound({
  home = '/',
  labels = {
    title: 'Page not found',
    typed: 'If you typed the web address, check it is correct.',
    pasted:
      'If you pasted the web address, check you copied the entire address.',
    home: 'Go to the home page',
  },
}: {
  home?: string
  labels?: { title: string; typed: string; pasted: string; home: string }
}) {
  return (
    <section className="flex max-w-xl flex-col items-start gap-4">
      <h1 className="font-heading text-2xl font-medium">{labels.title}</h1>
      <p className="text-base">{labels.typed}</p>
      <p className="text-base">{labels.pasted}</p>
      <Link
        href={home}
        className="text-base underline underline-offset-4 hover:text-primary"
      >
        {labels.home}
      </Link>
    </section>
  )
}
