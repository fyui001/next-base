import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { expect, userEvent, within } from 'storybook/test'
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from '@/components/ui/pagination'
import { PaginationGuide } from './guides/PaginationGuide'

const meta = {
  title: 'UI/Pagination',
  component: Pagination,
  parameters: { layout: 'centered' },
} satisfies Meta<typeof Pagination>

export default meta
type Story = StoryObj<typeof meta>

export const Guidelines: Story = {
  parameters: { layout: 'fullscreen' },
  render: () => <PaginationGuide />,
}

const LAST = 10

function pagesAround(current: number) {
  const pages = new Set([1, current - 1, current, current + 1, LAST])
  return [...pages]
    .filter((page) => page >= 1 && page <= LAST)
    .sort((a, b) => a - b)
}

function Pager({
  initial,
  labels = {
    nav: 'Pagination',
    previous: 'Previous',
    next: 'Next',
    previousLabel: 'Go to previous page',
    nextLabel: 'Go to next page',
  },
}: {
  initial: number
  labels?: {
    nav: string
    previous: string
    next: string
    previousLabel: string
    nextLabel: string
  }
}) {
  const [current, setCurrent] = useState(initial)
  const go = (page: number) => (event: React.MouseEvent) => {
    event.preventDefault()
    setCurrent(page)
  }
  const pages = pagesAround(current)
  return (
    <Pagination aria-label={labels.nav}>
      <PaginationContent>
        <PaginationItem>
          {current > 1 ? (
            <PaginationPrevious
              href={`#page-${current - 1}`}
              onClick={go(current - 1)}
              text={labels.previous}
              aria-label={labels.previousLabel}
            />
          ) : (
            <PaginationPrevious
              role="link"
              aria-disabled="true"
              text={labels.previous}
              aria-label={labels.previousLabel}
            />
          )}
        </PaginationItem>
        {pages.flatMap((page, index) => [
          ...(index > 0 && page - pages[index - 1] > 1
            ? [
                <PaginationItem key={`gap-${page}`}>
                  <PaginationEllipsis />
                </PaginationItem>,
              ]
            : []),
          <PaginationItem key={page}>
            <PaginationLink
              href={`#page-${page}`}
              isActive={page === current}
              onClick={go(page)}
            >
              {page}
            </PaginationLink>
          </PaginationItem>,
        ])}
        <PaginationItem>
          {current < LAST ? (
            <PaginationNext
              href={`#page-${current + 1}`}
              onClick={go(current + 1)}
              text={labels.next}
              aria-label={labels.nextLabel}
            />
          ) : (
            <PaginationNext
              role="link"
              aria-disabled="true"
              text={labels.next}
              aria-label={labels.nextLabel}
            />
          )}
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  )
}

export const Default: Story = {
  render: () => <Pager initial={5} />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const nav = canvas.getByRole('navigation', { name: 'Pagination' })
    await expect(nav).toBeVisible()
    await expect(canvas.getByRole('link', { name: '5' })).toHaveAttribute(
      'aria-current',
      'page',
    )

    await userEvent.tab()
    await expect(
      canvas.getByRole('link', { name: 'Go to previous page' }),
    ).toHaveFocus()
    await userEvent.tab()
    await expect(canvas.getByRole('link', { name: '1' })).toHaveFocus()
    await userEvent.tab()
    await userEvent.tab()
    await expect(canvas.getByRole('link', { name: '5' })).toHaveFocus()
    await userEvent.tab()
    await expect(canvas.getByRole('link', { name: '6' })).toHaveFocus()
    await userEvent.keyboard('{Enter}')
    await expect(canvas.getByRole('link', { name: '6' })).toHaveAttribute(
      'aria-current',
      'page',
    )
    await expect(canvas.getByRole('link', { name: '5' })).not.toHaveAttribute(
      'aria-current',
    )
  },
}

export const FirstPage: Story = {
  render: () => <Pager initial={1} />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const previous = canvasElement.querySelector('[aria-disabled=true]')!
    await expect(previous).not.toHaveAttribute('href')
    await userEvent.tab()
    await expect(canvas.getByRole('link', { name: '1' })).toHaveFocus()
    await expect(canvas.getByRole('link', { name: '1' })).toHaveAttribute(
      'aria-current',
      'page',
    )
    await userEvent.tab()
    await userEvent.tab()
    await userEvent.tab()
    await expect(
      canvas.getByRole('link', { name: 'Go to next page' }),
    ).toHaveFocus()
    await userEvent.keyboard('{Enter}')
    await expect(canvas.getByRole('link', { name: '2' })).toHaveAttribute(
      'aria-current',
      'page',
    )
  },
}

export const LastPage: Story = {
  render: () => <Pager initial={LAST} />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByRole('link', { name: '10' })).toHaveAttribute(
      'aria-current',
      'page',
    )
    const next = canvas.getByRole('link', { name: 'Go to next page' })
    await expect(next).toHaveAttribute('aria-disabled', 'true')
    await expect(next).not.toHaveAttribute('href')
    await expect(next).not.toHaveAttribute('tabindex')
  },
}

export const Japanese: Story = {
  render: () => (
    <Pager
      initial={3}
      labels={{
        nav: 'ページ送り',
        previous: '前のページ',
        next: '次のページ',
        previousLabel: '前のページ',
        nextLabel: '次のページ',
      }}
    />
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(
      canvas.getByRole('navigation', { name: 'ページ送り' }),
    ).toBeVisible()
    await expect(
      canvas.getByRole('link', { name: '前のページ' }),
    ).toHaveTextContent('前のページ')
    await expect(
      canvas.getByRole('link', { name: '次のページ' }),
    ).toHaveTextContent('次のページ')
  },
}

export const Ellipsis: Story = {
  render: () => <Pager initial={5} />,
  play: async ({ canvasElement }) => {
    const ellipses = canvasElement.querySelectorAll(
      '[data-slot=pagination-ellipsis]',
    )
    await expect(ellipses).toHaveLength(2)
    for (const ellipsis of ellipses)
      await expect(ellipsis).toHaveAttribute('aria-hidden', 'true')
  },
}
