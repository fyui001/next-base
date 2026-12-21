import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import {
  AlignCenterIcon,
  AlignLeftIcon,
  AlignRightIcon,
  BoldIcon,
  ItalicIcon,
  UnderlineIcon,
} from 'lucide-react'
import { expect, userEvent, within } from 'storybook/test'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import { ToggleGroupGuide } from './guides/ToggleGroupGuide'

const meta = {
  title: 'UI/ToggleGroup',
  component: ToggleGroup,
  parameters: { layout: 'centered' },
} satisfies Meta<typeof ToggleGroup>

export default meta
type Story = StoryObj<typeof meta>

export const Guidelines: Story = {
  parameters: { layout: 'fullscreen' },
  render: () => <ToggleGroupGuide />,
}

function Alignment(props: React.ComponentProps<typeof ToggleGroup>) {
  return (
    <ToggleGroup aria-label="Text alignment" {...props}>
      <ToggleGroupItem value="left" aria-label="Align left">
        <AlignLeftIcon />
      </ToggleGroupItem>
      <ToggleGroupItem value="center" aria-label="Align center">
        <AlignCenterIcon />
      </ToggleGroupItem>
      <ToggleGroupItem value="right" aria-label="Align right">
        <AlignRightIcon />
      </ToggleGroupItem>
    </ToggleGroup>
  )
}

export const Single: Story = {
  render: () => <Alignment defaultValue={['left']} />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const left = canvas.getByRole('button', { name: 'Align left' })
    const center = canvas.getByRole('button', { name: 'Align center' })
    const right = canvas.getByRole('button', { name: 'Align right' })
    await expect(
      canvas.getByRole('group', { name: 'Text alignment' }),
    ).toBeVisible()
    await expect(left).toHaveAttribute('aria-pressed', 'true')

    await userEvent.tab()
    await expect(left).toHaveFocus()
    await userEvent.keyboard('{ArrowRight}')
    await expect(center).toHaveFocus()
    await expect(left).toHaveAttribute('aria-pressed', 'true')
    await userEvent.keyboard(' ')
    await expect(center).toHaveAttribute('aria-pressed', 'true')
    await expect(left).toHaveAttribute('aria-pressed', 'false')

    await userEvent.keyboard('{ArrowRight}')
    await expect(right).toHaveFocus()
    await userEvent.keyboard('{ArrowRight}')
    await expect(left).toHaveFocus()
    await userEvent.keyboard('{End}')
    await expect(right).toHaveFocus()
    await userEvent.keyboard('{Enter}')
    await expect(right).toHaveAttribute('aria-pressed', 'true')
    await expect(center).toHaveAttribute('aria-pressed', 'false')

    await userEvent.tab()
    await expect(right).not.toHaveFocus()
    await userEvent.tab({ shift: true })
    await expect(right).toHaveFocus()

    await userEvent.keyboard(' ')
    for (const item of [left, center, right])
      await expect(item).toHaveAttribute('aria-pressed', 'false')
  },
}

export const Multiple: Story = {
  render: () => (
    <ToggleGroup multiple variant="outline" aria-label="Text style">
      <ToggleGroupItem value="bold" aria-label="Bold">
        <BoldIcon />
      </ToggleGroupItem>
      <ToggleGroupItem value="italic" aria-label="Italic">
        <ItalicIcon />
      </ToggleGroupItem>
      <ToggleGroupItem value="underline" aria-label="Underline">
        <UnderlineIcon />
      </ToggleGroupItem>
    </ToggleGroup>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const bold = canvas.getByRole('button', { name: 'Bold' })
    const italic = canvas.getByRole('button', { name: 'Italic' })
    const underline = canvas.getByRole('button', { name: 'Underline' })

    await userEvent.tab()
    await expect(bold).toHaveFocus()
    await userEvent.keyboard(' ')
    await userEvent.keyboard('{ArrowRight}{ArrowRight}')
    await expect(underline).toHaveFocus()
    await userEvent.keyboard(' ')
    await expect(bold).toHaveAttribute('aria-pressed', 'true')
    await expect(underline).toHaveAttribute('aria-pressed', 'true')
    await expect(italic).toHaveAttribute('aria-pressed', 'false')

    await userEvent.keyboard('{Home}')
    await expect(bold).toHaveFocus()
    await userEvent.keyboard('{Enter}')
    await expect(bold).toHaveAttribute('aria-pressed', 'false')
    await expect(underline).toHaveAttribute('aria-pressed', 'true')
  },
}

export const Segmented: Story = {
  render: () => (
    <Alignment variant="outline" spacing={0} defaultValue={['center']} />
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const left = canvas.getByRole('button', { name: 'Align left' })
    const right = canvas.getByRole('button', { name: 'Align right' })
    await userEvent.tab()
    await expect(left).toHaveFocus()
    await userEvent.keyboard('{ArrowLeft}')
    await expect(right).toHaveFocus()
    await userEvent.keyboard(' ')
    await expect(right).toHaveAttribute('aria-pressed', 'true')
    await expect(
      canvas.getByRole('button', { name: 'Align center' }),
    ).toHaveAttribute('aria-pressed', 'false')
  },
}

export const Vertical: Story = {
  render: () => (
    <Alignment
      orientation="vertical"
      variant="outline"
      defaultValue={['left']}
    />
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const group = canvas.getByRole('group', { name: 'Text alignment' })
    await expect(group).toHaveAttribute('data-orientation', 'vertical')
    await userEvent.tab()
    await userEvent.keyboard('{ArrowDown}')
    const center = canvas.getByRole('button', { name: 'Align center' })
    await expect(center).toHaveFocus()
    await userEvent.keyboard(' ')
    await expect(center).toHaveAttribute('aria-pressed', 'true')
    await userEvent.keyboard('{ArrowUp}')
    await expect(
      canvas.getByRole('button', { name: 'Align left' }),
    ).toHaveFocus()
  },
}

export const WithText: Story = {
  render: () => (
    <ToggleGroup variant="outline" defaultValue={['week']} aria-label="Range">
      <ToggleGroupItem value="day">Day</ToggleGroupItem>
      <ToggleGroupItem value="week">Week</ToggleGroupItem>
      <ToggleGroupItem value="month">Month</ToggleGroupItem>
    </ToggleGroup>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.tab()
    await expect(canvas.getByRole('button', { name: 'Day' })).toHaveFocus()
    await userEvent.keyboard('{ArrowRight}{ArrowRight}{Enter}')
    await expect(canvas.getByRole('button', { name: 'Month' })).toHaveAttribute(
      'aria-pressed',
      'true',
    )
  },
}

export const DisabledItem: Story = {
  render: () => (
    <ToggleGroup variant="outline" aria-label="Text style" multiple>
      <ToggleGroupItem value="bold" aria-label="Bold">
        <BoldIcon />
      </ToggleGroupItem>
      <ToggleGroupItem value="italic" aria-label="Italic" disabled>
        <ItalicIcon />
      </ToggleGroupItem>
      <ToggleGroupItem value="underline" aria-label="Underline">
        <UnderlineIcon />
      </ToggleGroupItem>
    </ToggleGroup>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByRole('button', { name: 'Italic' })).toBeDisabled()
    await userEvent.tab()
    await userEvent.keyboard('{ArrowRight}')
    await expect(
      canvas.getByRole('button', { name: 'Underline' }),
    ).toHaveFocus()
  },
}

export const Disabled: Story = {
  render: () => <Alignment disabled defaultValue={['left']} />,
  play: async ({ canvasElement }) => {
    const buttons = within(canvasElement).getAllByRole('button')
    for (const button of buttons) await expect(button).toBeDisabled()
  },
}
