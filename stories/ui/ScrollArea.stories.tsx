import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { expect, userEvent, waitFor, within } from 'storybook/test'
import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area'
import { Separator } from '@/components/ui/separator'
import { ScrollAreaGuide } from './guides/ScrollAreaGuide'

const TAGS = Array.from({ length: 40 }, (_, index) => `v1.${40 - index}.0`)

const ALBUMS = [
  'Morning Light',
  'Harbor Lines',
  'Paper Moons',
  'Quiet Rooms',
  'Northern Roads',
  'Glass Garden',
  'Slow Rivers',
  'Late Trains',
]

const meta = {
  title: 'UI/ScrollArea',
  component: ScrollArea,
  parameters: { layout: 'centered' },
} satisfies Meta<typeof ScrollArea>

export default meta
type Story = StoryObj<typeof meta>

export const Guidelines: Story = {
  parameters: { layout: 'fullscreen' },
  render: () => <ScrollAreaGuide />,
}

function TagList() {
  return (
    <ScrollArea
      role="region"
      aria-label="Tags"
      className="h-72 w-48 rounded-md border"
    >
      <div className="p-4">
        <h4 className="mb-4 text-sm font-medium">Tags</h4>
        {TAGS.map((tag) => (
          <div key={tag}>
            <div className="text-sm">{tag}</div>
            <Separator className="my-2" />
          </div>
        ))}
      </div>
    </ScrollArea>
  )
}

export const Vertical: Story = {
  render: () => <TagList />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByRole('region', { name: 'Tags' })).toBeVisible()
    const viewport = canvasElement.querySelector<HTMLElement>(
      '[data-slot=scroll-area-viewport]',
    )!
    await waitFor(() => expect(viewport).toHaveAttribute('tabindex', '0'))
    await userEvent.tab()
    await expect(viewport).toHaveFocus()
    await expect(viewport.scrollHeight).toBeGreaterThan(viewport.clientHeight)
    await userEvent.tab()
    await expect(viewport).not.toHaveFocus()
  },
}

export const Horizontal: Story = {
  render: () => (
    <ScrollArea
      role="region"
      aria-label="Albums"
      className="w-72 rounded-md border whitespace-nowrap sm:w-96"
    >
      <div className="flex w-max gap-4 p-4">
        {ALBUMS.map((album) => (
          <figure key={album} className="shrink-0">
            <div className="size-28 rounded-md bg-muted" />
            <figcaption className="pt-2 text-xs text-muted-foreground">
              {album}
            </figcaption>
          </figure>
        ))}
      </div>
      <ScrollBar orientation="horizontal" />
    </ScrollArea>
  ),
  play: async ({ canvasElement }) => {
    const viewport = canvasElement.querySelector<HTMLElement>(
      '[data-slot=scroll-area-viewport]',
    )!
    await waitFor(() => expect(viewport).toHaveAttribute('tabindex', '0'))
    await userEvent.tab()
    await expect(viewport).toHaveFocus()
    await expect(viewport.scrollWidth).toBeGreaterThan(viewport.clientWidth)
  },
}

export const ShortContent: Story = {
  render: () => (
    <ScrollArea
      role="region"
      aria-label="Notes"
      className="h-48 w-48 rounded-md border"
    >
      <p className="p-4 text-sm">Nothing to scroll here.</p>
    </ScrollArea>
  ),
  play: async ({ canvasElement }) => {
    const viewport = canvasElement.querySelector<HTMLElement>(
      '[data-slot=scroll-area-viewport]',
    )!
    await waitFor(() => expect(viewport).toHaveAttribute('tabindex', '-1'))
  },
}
