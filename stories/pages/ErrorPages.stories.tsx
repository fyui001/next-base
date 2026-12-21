import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { expect, fn, userEvent, within } from 'storybook/test'
import AppShell from '@/components/layout/AppShell'
import { PageNotFound } from '@/components/states/PageNotFound'
import { ServiceProblem } from '@/components/states/ServiceProblem'

const meta = {
  title: 'Pages/Errors',
  parameters: {
    layout: 'fullscreen',
    nextjs: { navigation: { pathname: '/users' } },
  },
} satisfies Meta

export default meta
type Story = StoryObj

const retry = fn()

export const ProblemWithTheService: Story = {
  render: () => (
    <AppShell>
      <div className="p-6">
        <ServiceProblem onRetry={retry} />
      </div>
    </AppShell>
  ),
  play: async ({ canvasElement }) => {
    retry.mockClear()
    const canvas = within(canvasElement)
    await expect(
      canvas.getByRole('heading', {
        level: 1,
        name: 'Sorry, there is a problem with the service',
      }),
    ).toBeInTheDocument()
    await userEvent.click(canvas.getByRole('button', { name: 'Try again' }))
    await expect(retry).toHaveBeenCalledOnce()
  },
}

export const NotFound: Story = {
  render: () => (
    <main className="mx-auto flex min-h-dvh max-w-4xl items-center p-6">
      <PageNotFound />
    </main>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(
      canvas.getByRole('heading', { level: 1, name: 'Page not found' }),
    ).toBeInTheDocument()
    await expect(
      canvas.getByRole('link', { name: 'Go to the home page' }),
    ).toHaveAttribute('href', '/')
    await expect(canvas.queryByText(/404/)).toBeNull()
  },
}
