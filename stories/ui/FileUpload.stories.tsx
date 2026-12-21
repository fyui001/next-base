import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { expect, fn, userEvent, within } from 'storybook/test'
import { FileUpload } from '@/components/ui/file-upload'
import { FileUploadGuide } from './guides/FileUploadGuide'

const meta = {
  title: 'UI/FileUpload',
  component: FileUpload,
  parameters: { layout: 'centered' },
} satisfies Meta<typeof FileUpload>

export default meta
type Story = StoryObj<typeof meta>

function file(name: string, size: number, type: string) {
  return new File([new Uint8Array(size)], name, { type })
}

export const Guidelines: Story = {
  parameters: { layout: 'fullscreen' },
  render: () => <FileUploadGuide />,
}

function Controlled({
  onValueChange,
}: {
  onValueChange?: (files: File[]) => void
}) {
  const [files, setFiles] = useState<File[]>([])
  return (
    <div className="w-80 max-w-full">
      <FileUpload
        value={files}
        onValueChange={(next) => {
          setFiles(next)
          onValueChange?.(next)
        }}
        accept="image/*,.pdf"
        multiple
        maxSize={1024 * 1024}
        labels={{ hint: 'PNG, JPEG or PDF, up to 1 MB each' }}
      />
    </div>
  )
}

export const Default: Story = {
  args: { onValueChange: fn() },
  render: (args) => <Controlled onValueChange={args.onValueChange} />,
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement)
    const input = canvas.getByLabelText(/Drop files here/)
    await expect(input).toHaveAccessibleDescription(
      'PNG, JPEG or PDF, up to 1 MB each',
    )

    await userEvent.tab()
    await expect(input).toHaveFocus()

    await userEvent.upload(input, [
      file('receipt-march.pdf', 2048, 'application/pdf'),
      file('photo.png', 512, 'image/png'),
    ])
    const list = canvas.getByRole('list', { name: 'Chosen files' })
    await expect(within(list).getAllByRole('listitem')).toHaveLength(2)
    await expect(args.onValueChange).toHaveBeenLastCalledWith([
      expect.objectContaining({ name: 'receipt-march.pdf' }),
      expect.objectContaining({ name: 'photo.png' }),
    ])

    await userEvent.tab()
    await expect(
      canvas.getByRole('button', { name: 'Remove receipt-march.pdf' }),
    ).toHaveFocus()
    await userEvent.keyboard('{Enter}')
    await expect(within(list).getAllByRole('listitem')).toHaveLength(1)
    await expect(input).toHaveFocus()
  },
}

export const Rejected: Story = {
  render: () => <Controlled />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const input = canvas.getByLabelText(/Drop files here/)
    await userEvent.upload(
      input,
      [
        file('notes.txt', 100, 'text/plain'),
        file('scan.pdf', 2 * 1024 * 1024, 'application/pdf'),
      ],
      { applyAccept: false },
    )
    const rejected = canvas.getByRole('list', { name: 'Files not added' })
    await expect(rejected).toHaveTextContent(
      'This type of file is not accepted',
    )
    await expect(rejected).toHaveTextContent('Larger than 1 MB')
    await expect(
      canvas.queryByRole('list', { name: 'Chosen files' }),
    ).not.toBeInTheDocument()
  },
}

export const Single: Story = {
  render: () => (
    <div className="w-80 max-w-full">
      <FileUpload
        accept="image/*"
        labels={{ prompt: 'Choose a profile photo' }}
      />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const input = canvas.getByLabelText('Choose a profile photo')
    await userEvent.upload(input, file('first.png', 10, 'image/png'))
    await userEvent.upload(input, file('second.png', 10, 'image/png'))
    const list = canvas.getByRole('list', { name: 'Chosen files' })
    await expect(within(list).getAllByRole('listitem')).toHaveLength(1)
    await expect(list).toHaveTextContent('second.png')
  },
}

export const LongFileName: Story = {
  render: () => (
    <div className="w-72 max-w-full">
      <FileUpload
        multiple
        defaultValue={[
          file(
            'quarterly-report-final-version-reviewed-by-everyone-2026.pdf',
            3 * 1024 * 1024,
            'application/pdf',
          ),
        ]}
      />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const name = canvasElement.querySelector('[data-slot=file-upload-name]')
    await expect(name).toHaveAttribute(
      'title',
      'quarterly-report-final-version-reviewed-by-everyone-2026.pdf',
    )
    await expect(canvas.getByRole('list')).toHaveTextContent('3 MB')
  },
}

export const Japanese: Story = {
  render: () => (
    <div className="w-80 max-w-full">
      <FileUpload
        multiple
        maxSize={5 * 1024 * 1024}
        defaultValue={[file('見積書.pdf', 120 * 1024, 'application/pdf')]}
        labels={{
          prompt: 'ここにファイルを置くか、選んでください',
          hint: '1 ファイル 5 MB まで',
          files: '選んだファイル',
          rejected: '追加できなかったファイル',
          remove: (name) => `${name} を外す`,
          rejection: (reason, max) =>
            reason === 'size'
              ? `${max} を超えています`
              : '受け付けない種類です',
        }}
      />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(
      canvas.getByRole('list', { name: '選んだファイル' }),
    ).toBeInTheDocument()
    await userEvent.tab()
    await userEvent.tab()
    await expect(
      canvas.getByRole('button', { name: '見積書.pdf を外す' }),
    ).toHaveFocus()
  },
}

export const Disabled: Story = {
  render: () => (
    <div className="w-80 max-w-full">
      <FileUpload disabled />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByLabelText(/Drop files here/)).toBeDisabled()
  },
}

export const Invalid: Story = {
  render: () => (
    <div className="grid w-80 max-w-full gap-2">
      <FileUpload aria-invalid aria-describedby="upload-error" />
      <p id="upload-error" className="text-sm text-destructive">
        Attach at least one file.
      </p>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const input = canvas.getByLabelText(/Drop files here/)
    await expect(input).toHaveAttribute('aria-invalid', 'true')
    await expect(input).toHaveAccessibleDescription('Attach at least one file.')
  },
}
