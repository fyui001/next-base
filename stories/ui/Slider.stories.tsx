import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { expect, userEvent, within } from 'storybook/test'
import {
  Slider,
  SliderControl,
  SliderLabel,
  SliderMarks,
  SliderValue,
} from '@/components/ui/slider'
import { SliderGuide } from './guides/SliderGuide'

const meta = {
  title: 'UI/Slider',
  component: Slider,
  parameters: { layout: 'centered' },
} satisfies Meta<typeof Slider>

export default meta
type Story = StoryObj<typeof meta>

export const Guidelines: Story = {
  parameters: { layout: 'fullscreen' },
  render: () => <SliderGuide />,
}

export const Default: Story = {
  render: () => (
    <Slider defaultValue={40} className="w-72">
      <SliderLabel>Volume</SliderLabel>
      <SliderValue />
      <SliderControl />
    </Slider>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const slider = canvas.getByRole('slider', { name: 'Volume' })
    await expect(slider).toHaveAttribute('aria-valuenow', '40')

    slider.focus()
    await userEvent.keyboard('{ArrowRight}')
    await expect(slider).toHaveAttribute('aria-valuenow', '41')
    await userEvent.keyboard('{PageUp}')
    await expect(slider).toHaveAttribute('aria-valuenow', '51')
    await userEvent.keyboard('{End}')
    await expect(slider).toHaveAttribute('aria-valuenow', '100')
    await userEvent.keyboard('{Home}')
    await expect(slider).toHaveAttribute('aria-valuenow', '0')
    await expect(
      canvasElement.querySelector('[data-slot=slider-value]'),
    ).toHaveTextContent('0')
  },
}

export const Range: Story = {
  render: () => (
    <Slider
      defaultValue={[2000, 8000]}
      min={0}
      max={10000}
      step={500}
      minStepsBetweenValues={1}
      format={{ style: 'currency', currency: 'JPY' }}
      locale="ja-JP"
      className="w-72"
    >
      <SliderLabel>Price</SliderLabel>
      <SliderValue />
      <SliderControl thumbLabels={['Lowest price', 'Highest price']} />
    </Slider>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const lowest = canvas.getByRole('slider', { name: 'Lowest price' })
    const highest = canvas.getByRole('slider', { name: 'Highest price' })
    await expect(lowest).toHaveAttribute('aria-valuenow', '2000')
    await expect(highest).toHaveAttribute('aria-valuenow', '8000')

    highest.focus()
    await userEvent.keyboard('{ArrowLeft}')
    await expect(highest).toHaveAttribute('aria-valuenow', '7500')
    await expect(lowest).toHaveAttribute('aria-valuenow', '2000')
  },
}

export const WithMarks: Story = {
  render: () => (
    <Slider defaultValue={50} step={25} className="w-72">
      <SliderLabel>Quality</SliderLabel>
      <SliderValue />
      <SliderControl />
      <SliderMarks marks={[0, 25, 50, 75, 100]} />
    </Slider>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const slider = canvas.getByRole('slider', { name: 'Quality' })
    slider.focus()
    await userEvent.keyboard('{ArrowRight}')
    await expect(slider).toHaveAttribute('aria-valuenow', '75')
  },
}

export const Vertical: Story = {
  render: () => (
    <Slider defaultValue={60} orientation="vertical">
      <SliderLabel>Level</SliderLabel>
      <SliderControl />
      <SliderMarks marks={[0, 50, 100]} />
      <SliderValue />
    </Slider>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const slider = canvas.getByRole('slider', { name: 'Level' })
    await expect(slider).toHaveAttribute('aria-orientation', 'vertical')
    slider.focus()
    await userEvent.keyboard('{ArrowUp}')
    await expect(slider).toHaveAttribute('aria-valuenow', '61')
  },
}

export const Disabled: Story = {
  render: () => (
    <Slider defaultValue={30} disabled className="w-72">
      <SliderLabel>Volume</SliderLabel>
      <SliderValue />
      <SliderControl />
    </Slider>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByRole('slider', { name: 'Volume' })).toBeDisabled()
  },
}

export const WithoutVisibleLabel: Story = {
  render: () => (
    <Slider defaultValue={70} className="w-72">
      <SliderControl thumbLabels={['Zoom']} />
    </Slider>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByRole('slider', { name: 'Zoom' })).toHaveAttribute(
      'aria-valuenow',
      '70',
    )
  },
}
