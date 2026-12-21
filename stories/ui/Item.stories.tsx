import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { BadgeCheckIcon, ChevronRightIcon, FileTextIcon } from 'lucide-react'
import { expect, userEvent, within } from 'storybook/test'
import { Button } from '@/components/ui/button'
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemMedia,
  ItemSeparator,
  ItemTitle,
} from '@/components/ui/item'
import { ItemGuide } from './guides/ItemGuide'

const meta = {
  title: 'UI/Item',
  component: Item,
  parameters: { layout: 'padded' },
} satisfies Meta<typeof Item>

export default meta
type Story = StoryObj<typeof meta>

export const Guidelines: Story = {
  parameters: { layout: 'fullscreen' },
  render: () => <ItemGuide />,
}

export const Default: Story = {
  render: () => (
    <Item variant="outline" className="max-w-md">
      <ItemMedia variant="icon">
        <FileTextIcon />
      </ItemMedia>
      <ItemContent>
        <ItemTitle>Quarterly report</ItemTitle>
        <ItemDescription>PDF, 2.4 MB, updated yesterday</ItemDescription>
      </ItemContent>
      <ItemActions>
        <Button variant="outline" size="sm">
          Download
        </Button>
      </ItemActions>
    </Item>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByText('Quarterly report')).toBeVisible()
    await userEvent.tab()
    await expect(canvas.getByRole('button', { name: 'Download' })).toHaveFocus()
  },
}

export const Variants: Story = {
  render: () => (
    <div className="flex max-w-md flex-col gap-4">
      {(['default', 'outline', 'muted'] as const).map((variant) => (
        <Item key={variant} variant={variant}>
          <ItemContent>
            <ItemTitle>{variant}</ItemTitle>
            <ItemDescription>Two-factor sign-in is on.</ItemDescription>
          </ItemContent>
        </Item>
      ))}
    </div>
  ),
  play: async ({ canvasElement }) => {
    const items = canvasElement.querySelectorAll('[data-slot=item]')
    await expect(items).toHaveLength(3)
    await expect(items[2]).toHaveAttribute('data-variant', 'muted')
  },
}

export const Sizes: Story = {
  render: () => (
    <div className="flex max-w-md flex-col gap-4">
      {(['default', 'sm', 'xs'] as const).map((size) => (
        <Item key={size} size={size} variant="outline">
          <ItemMedia variant="icon">
            <BadgeCheckIcon />
          </ItemMedia>
          <ItemContent>
            <ItemTitle>Size {size}</ItemTitle>
          </ItemContent>
        </Item>
      ))}
    </div>
  ),
  play: async ({ canvasElement }) => {
    const items = [...canvasElement.querySelectorAll('[data-slot=item]')]
    const heights = items.map((item) => item.getBoundingClientRect().height)
    await expect(heights[0]).toBeGreaterThan(heights[1])
    await expect(heights[1]).toBeGreaterThan(heights[2])
  },
}

export const AsLink: Story = {
  render: () => (
    <Item
      variant="outline"
      className="max-w-md"
      render={<a href="#settings-security" />}
    >
      <ItemContent>
        <ItemTitle>Security</ItemTitle>
        <ItemDescription>
          Password, two-factor sign-in, sessions
        </ItemDescription>
      </ItemContent>
      <ItemActions>
        <ChevronRightIcon className="size-4" aria-hidden />
      </ItemActions>
    </Item>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const link = canvas.getByRole('link', { name: /Security/ })
    await userEvent.tab()
    await expect(link).toHaveFocus()
    await expect(getComputedStyle(link).boxShadow).not.toBe('none')
  },
}

export const Group: Story = {
  render: () => (
    <ItemGroup className="max-w-md" aria-label="Members">
      {[
        { name: 'Aiko Tanaka', role: 'Owner' },
        { name: 'Ben Carter', role: 'Editor' },
        { name: 'Chloé Martin', role: 'Viewer' },
      ].map((member, index) => (
        <div key={member.name} role="listitem" className="contents">
          {index > 0 && <ItemSeparator />}
          <Item size="sm">
            <ItemContent>
              <ItemTitle>{member.name}</ItemTitle>
              <ItemDescription>{member.role}</ItemDescription>
            </ItemContent>
            <ItemActions>
              <Button variant="ghost" size="sm">
                Remove
              </Button>
            </ItemActions>
          </Item>
        </div>
      ))}
    </ItemGroup>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const list = canvas.getByRole('list', { name: 'Members' })
    await expect(within(list).getAllByRole('listitem')).toHaveLength(3)
    await userEvent.tab()
    await userEvent.tab()
    await expect(
      canvas.getAllByRole('button', { name: 'Remove' })[1],
    ).toHaveFocus()
  },
}

export const LongText: Story = {
  render: () => (
    <Item variant="outline" className="max-w-sm">
      <ItemMedia variant="icon">
        <FileTextIcon />
      </ItemMedia>
      <ItemContent>
        <ItemTitle>
          Minutes of the planning meeting for the spring release of the mobile
          application
        </ItemTitle>
        <ItemDescription>
          Shared by the product team with everyone in the workspace. Includes
          the decisions on pricing, the schedule and the open questions.
        </ItemDescription>
      </ItemContent>
    </Item>
  ),
  play: async ({ canvasElement }) => {
    const item = canvasElement.querySelector('[data-slot=item]')!
    const description = canvasElement.querySelector(
      '[data-slot=item-description]',
    )!
    const lineHeight = parseFloat(getComputedStyle(description).lineHeight)
    await expect(
      description.getBoundingClientRect().height,
    ).toBeLessThanOrEqual(lineHeight * 2 + 1)
    await expect(item.scrollWidth).toBeLessThanOrEqual(
      item.getBoundingClientRect().width,
    )
  },
}
