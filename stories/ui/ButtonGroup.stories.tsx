import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { ChevronDownIcon, MinusIcon, PlusIcon, SearchIcon } from 'lucide-react'
import { expect, userEvent, within } from 'storybook/test'
import { Button } from '@/components/ui/button'
import {
  ButtonGroup,
  ButtonGroupSeparator,
  ButtonGroupText,
} from '@/components/ui/button-group'
import { Input } from '@/components/ui/input'
import { ButtonGroupGuide } from './guides/ButtonGroupGuide'

const meta = {
  title: 'UI/ButtonGroup',
  component: ButtonGroup,
  parameters: { layout: 'centered' },
} satisfies Meta<typeof ButtonGroup>

export default meta
type Story = StoryObj<typeof meta>

export const Guidelines: Story = {
  parameters: { layout: 'fullscreen' },
  render: () => <ButtonGroupGuide />,
}

export const Default: Story = {
  render: () => (
    <ButtonGroup aria-label="Message actions">
      <Button variant="outline">Archive</Button>
      <Button variant="outline">Report</Button>
      <Button variant="outline">Snooze</Button>
    </ButtonGroup>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const group = canvas.getByRole('group', { name: 'Message actions' })
    const buttons = within(group).getAllByRole('button')
    await expect(buttons).toHaveLength(3)

    await userEvent.tab()
    await expect(buttons[0]).toHaveFocus()
    await userEvent.tab()
    await expect(buttons[1]).toHaveFocus()
    await userEvent.tab()
    await expect(buttons[2]).toHaveFocus()

    const radius = (el: Element) => getComputedStyle(el).borderTopLeftRadius
    await expect(radius(buttons[1])).toBe('0px')
    await expect(radius(buttons[0])).not.toBe('0px')
  },
}

export const Counter: Story = {
  render: () => (
    <ButtonGroup aria-label="Quantity">
      <Button variant="outline" size="icon" aria-label="Decrease">
        <MinusIcon />
      </Button>
      <ButtonGroupText>2</ButtonGroupText>
      <Button variant="outline" size="icon" aria-label="Increase">
        <PlusIcon />
      </Button>
    </ButtonGroup>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.tab()
    await expect(canvas.getByRole('button', { name: 'Decrease' })).toHaveFocus()
    await userEvent.tab()
    await expect(canvas.getByRole('button', { name: 'Increase' })).toHaveFocus()
  },
}

export const WithInput: Story = {
  render: () => (
    <ButtonGroup aria-label="Search">
      <Input placeholder="Search…" aria-label="Search terms" />
      <Button variant="outline" size="icon" aria-label="Search">
        <SearchIcon />
      </Button>
    </ButtonGroup>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.tab()
    const input = canvas.getByRole('textbox', { name: 'Search terms' })
    await expect(input).toHaveFocus()
    await userEvent.type(input, 'invoice')
    await userEvent.tab()
    await expect(
      within(canvas.getByRole('group')).getByRole('button', {
        name: 'Search',
      }),
    ).toHaveFocus()
  },
}

export const WithText: Story = {
  render: () => (
    <ButtonGroup>
      <ButtonGroupText render={<label htmlFor="site-url" />}>
        https://
      </ButtonGroupText>
      <Input id="site-url" placeholder="example.com" />
    </ButtonGroup>
  ),
  play: async ({ canvasElement }) => {
    const input = within(canvasElement).getByRole('textbox', {
      name: 'https://',
    })
    await userEvent.tab()
    await expect(input).toHaveFocus()
  },
}

export const SplitButton: Story = {
  render: () => (
    <ButtonGroup aria-label="Save options">
      <Button>Save</Button>
      <ButtonGroupSeparator />
      <Button size="icon" aria-label="More save options">
        <ChevronDownIcon />
      </Button>
    </ButtonGroup>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.tab()
    await expect(canvas.getByRole('button', { name: 'Save' })).toHaveFocus()
    await userEvent.tab()
    await expect(
      canvas.getByRole('button', { name: 'More save options' }),
    ).toHaveFocus()
  },
}

export const Vertical: Story = {
  render: () => (
    <ButtonGroup orientation="vertical" aria-label="Zoom">
      <Button variant="outline" size="icon" aria-label="Zoom in">
        <PlusIcon />
      </Button>
      <Button variant="outline" size="icon" aria-label="Zoom out">
        <MinusIcon />
      </Button>
    </ButtonGroup>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const group = canvas.getByRole('group', { name: 'Zoom' })
    await expect(group).toHaveAttribute('data-orientation', 'vertical')
    const zoomIn = canvas.getByRole('button', { name: 'Zoom in' })
    const zoomOut = canvas.getByRole('button', { name: 'Zoom out' })
    await expect(zoomOut.getBoundingClientRect().top).toBeGreaterThan(
      zoomIn.getBoundingClientRect().top,
    )
    await userEvent.tab()
    await userEvent.tab()
    await expect(zoomOut).toHaveFocus()
  },
}

export const Nested: Story = {
  render: () => (
    <ButtonGroup aria-label="Pages">
      <ButtonGroup>
        <Button variant="outline">1</Button>
        <Button variant="outline">2</Button>
        <Button variant="outline">3</Button>
      </ButtonGroup>
      <ButtonGroup>
        <Button variant="outline">Next</Button>
      </ButtonGroup>
    </ButtonGroup>
  ),
  play: async ({ canvasElement }) => {
    const outer = within(canvasElement).getByRole('group', { name: 'Pages' })
    await expect(getComputedStyle(outer).columnGap).toBe('8px')
  },
}
