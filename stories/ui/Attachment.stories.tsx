import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { expect, fn, userEvent, within } from 'storybook/test'
import { FileTextIcon, ImageIcon, RotateCwIcon, XIcon } from 'lucide-react'
import {
  Attachment,
  AttachmentAction,
  AttachmentActions,
  AttachmentContent,
  AttachmentDescription,
  AttachmentGroup,
  AttachmentMedia,
  AttachmentTitle,
  AttachmentTrigger,
} from '@/components/ui/attachment'
import { AttachmentGuide } from './guides/AttachmentGuide'

const meta = {
  title: 'UI/Attachment',
  component: Attachment,
  parameters: { layout: 'centered' },
} satisfies Meta<typeof Attachment>

export default meta
type Story = StoryObj<typeof meta>

export const Guidelines: Story = {
  parameters: { layout: 'fullscreen' },
  render: () => <AttachmentGuide />,
}

const openFile = fn()
const removeFile = fn()

export const Default: Story = {
  render: () => (
    <Attachment>
      <AttachmentMedia>
        <FileTextIcon />
      </AttachmentMedia>
      <AttachmentContent>
        <AttachmentTitle>contract.pdf</AttachmentTitle>
        <AttachmentDescription>PDF · 240 KB</AttachmentDescription>
      </AttachmentContent>
      <AttachmentTrigger
        aria-label="Open contract.pdf"
        onClick={() => openFile()}
      />
      <AttachmentActions>
        <AttachmentAction
          aria-label="Remove contract.pdf"
          onClick={() => removeFile()}
        >
          <XIcon />
        </AttachmentAction>
      </AttachmentActions>
    </Attachment>
  ),
  play: async ({ canvasElement }) => {
    openFile.mockClear()
    removeFile.mockClear()
    const canvas = within(canvasElement)
    await userEvent.tab()
    await expect(
      canvas.getByRole('button', { name: 'Open contract.pdf' }),
    ).toHaveFocus()
    await userEvent.keyboard('{Enter}')
    await expect(openFile).toHaveBeenCalledTimes(1)
    await userEvent.tab()
    await expect(
      canvas.getByRole('button', { name: 'Remove contract.pdf' }),
    ).toHaveFocus()
    await userEvent.keyboard(' ')
    await expect(removeFile).toHaveBeenCalledTimes(1)
  },
}

export const States: Story = {
  render: () => (
    <div className="flex max-w-full flex-col gap-3">
      {(['idle', 'uploading', 'processing', 'error', 'done'] as const).map(
        (state) => (
          <Attachment key={state} state={state}>
            <AttachmentMedia>
              <FileTextIcon />
            </AttachmentMedia>
            <AttachmentContent>
              <AttachmentTitle>report.xlsx</AttachmentTitle>
              <AttachmentDescription>
                {state === 'error' ? 'Upload failed' : state}
              </AttachmentDescription>
            </AttachmentContent>
            {state === 'error' && (
              <AttachmentActions>
                <AttachmentAction aria-label="Try again">
                  <RotateCwIcon />
                </AttachmentAction>
              </AttachmentActions>
            )}
          </Attachment>
        ),
      )}
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const items = canvasElement.querySelectorAll('[data-slot=attachment]')
    await expect(items).toHaveLength(5)
    await expect(items[3]).toHaveAttribute('data-state', 'error')
    await userEvent.tab()
    await expect(
      canvas.getByRole('button', { name: 'Try again' }),
    ).toHaveFocus()
  },
}

export const Sizes: Story = {
  render: () => (
    <div className="flex flex-col items-start gap-3">
      {(['default', 'sm', 'xs'] as const).map((size) => (
        <Attachment key={size} size={size}>
          <AttachmentMedia>
            <FileTextIcon />
          </AttachmentMedia>
          <AttachmentContent>
            <AttachmentTitle>notes-{size}.txt</AttachmentTitle>
          </AttachmentContent>
        </Attachment>
      ))}
    </div>
  ),
  play: async ({ canvasElement }) => {
    const items = canvasElement.querySelectorAll('[data-slot=attachment]')
    await expect(items[1]).toHaveAttribute('data-size', 'sm')
    await expect(items[2]).toHaveAttribute('data-size', 'xs')
  },
}

export const VerticalGroup: Story = {
  render: () => (
    <AttachmentGroup
      role="group"
      className="w-80 max-w-full"
      aria-label="Attached images"
    >
      {['beach.jpg', 'mountain.jpg', 'city-at-night.jpg', 'forest.jpg'].map(
        (name) => (
          <Attachment key={name} orientation="vertical">
            <AttachmentMedia>
              <ImageIcon />
            </AttachmentMedia>
            <AttachmentContent>
              <AttachmentTitle>{name}</AttachmentTitle>
            </AttachmentContent>
            <AttachmentActions>
              <AttachmentAction
                aria-label={`Remove ${name}`}
                variant="secondary"
              >
                <XIcon />
              </AttachmentAction>
            </AttachmentActions>
          </Attachment>
        ),
      )}
    </AttachmentGroup>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.tab()
    await expect(
      canvas.getByRole('button', { name: 'Remove beach.jpg' }),
    ).toHaveFocus()
    await userEvent.tab()
    await expect(
      canvas.getByRole('button', { name: 'Remove mountain.jpg' }),
    ).toHaveFocus()
  },
}

export const LongName: Story = {
  render: () => (
    <div className="w-64">
      <Attachment className="w-full">
        <AttachmentMedia>
          <FileTextIcon />
        </AttachmentMedia>
        <AttachmentContent>
          <AttachmentTitle>
            minutes-of-the-quarterly-planning-meeting-final.docx
          </AttachmentTitle>
          <AttachmentDescription>Word · 1.2 MB</AttachmentDescription>
        </AttachmentContent>
      </Attachment>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const item = canvasElement.querySelector(
      '[data-slot=attachment]',
    ) as HTMLElement
    await expect(item.scrollWidth).toBeLessThanOrEqual(item.clientWidth)
  },
}
