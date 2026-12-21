import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { expect, fn, userEvent, waitFor, within } from 'storybook/test'
import { Label } from '@/components/ui/label'
import { TagInput } from '@/components/ui/tag-input'
import { TagInputGuide } from './guides/TagInputGuide'

const meta = {
  title: 'UI/TagInput',
  component: TagInput,
  parameters: { layout: 'centered' },
} satisfies Meta<typeof TagInput>

export default meta
type Story = StoryObj<typeof meta>

const SUGGESTIONS = ['Design', 'Engineering', 'Marketing', 'Research', 'Sales']

export const Guidelines: Story = {
  parameters: { layout: 'fullscreen' },
  render: () => <TagInputGuide />,
}

export const Default: Story = {
  args: { onValueChange: fn() },
  render: (args) => (
    <div className="grid w-80 max-w-full gap-2">
      <Label htmlFor="labels">Labels</Label>
      <TagInput
        id="labels"
        defaultValue={['urgent']}
        placeholder="Add a label"
        onValueChange={args.onValueChange}
      />
    </div>
  ),
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement)
    const input = canvas.getByRole('combobox', { name: 'Labels' })

    await userEvent.tab()
    await expect(input).toHaveFocus()
    await userEvent.keyboard('billing{Enter}')
    await expect(args.onValueChange).toHaveBeenLastCalledWith([
      'urgent',
      'billing',
    ])
    await expect(input).toHaveValue('')

    await userEvent.keyboard('refund,')
    await expect(args.onValueChange).toHaveBeenLastCalledWith([
      'urgent',
      'billing',
      'refund',
    ])
    await expect(
      canvas.getByRole('button', { name: 'Remove refund' }),
    ).toBeInTheDocument()

    await userEvent.keyboard('billing{Enter}')
    await expect(
      canvas.getAllByRole('button', { name: /^Remove/ }),
    ).toHaveLength(3)

    await userEvent.keyboard('{Backspace}')
    await expect(args.onValueChange).toHaveBeenLastCalledWith([
      'urgent',
      'billing',
    ])
    await expect(
      canvas.queryByRole('button', { name: 'Remove refund' }),
    ).not.toBeInTheDocument()
  },
}

export const WithSuggestions: Story = {
  args: { onValueChange: fn() },
  render: (args) => (
    <div className="grid w-80 max-w-full gap-2">
      <Label htmlFor="teams">Teams</Label>
      <TagInput
        id="teams"
        suggestions={SUGGESTIONS}
        placeholder="Add a team"
        onValueChange={args.onValueChange}
      />
    </div>
  ),
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement)
    const body = within(canvasElement.ownerDocument.body)
    const input = canvas.getByRole('combobox', { name: 'Teams' })

    input.focus()
    await userEvent.keyboard('eng')
    await waitFor(() =>
      expect(body.getByRole('option', { name: 'Engineering' })).toBeVisible(),
    )
    await userEvent.keyboard('{ArrowDown}{Enter}')
    await expect(args.onValueChange).toHaveBeenLastCalledWith(['Engineering'])

    await userEvent.keyboard('Legal{Enter}')
    await expect(args.onValueChange).toHaveBeenLastCalledWith([
      'Engineering',
      'Legal',
    ])
  },
}

export const RemoveWithKeyboard: Story = {
  args: { onValueChange: fn() },
  render: (args) => (
    <div className="grid w-80 max-w-full gap-2">
      <Label htmlFor="topics">Topics</Label>
      <TagInput
        id="topics"
        defaultValue={['news', 'sports', 'weather']}
        onValueChange={args.onValueChange}
      />
    </div>
  ),
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement)
    const input = canvas.getByRole('combobox', { name: 'Topics' })
    input.focus()
    await userEvent.keyboard('{ArrowLeft}')
    await expect(canvas.getByLabelText('weather')).toHaveFocus()
    await userEvent.keyboard('{ArrowLeft}')
    await expect(canvas.getByLabelText('sports')).toHaveFocus()
    await userEvent.keyboard('{Delete}')
    await expect(args.onValueChange).toHaveBeenLastCalledWith([
      'news',
      'weather',
    ])
  },
}

export const ManyTags: Story = {
  render: () => (
    <div className="grid w-72 max-w-full gap-2">
      <Label htmlFor="many">Skills</Label>
      <TagInput
        id="many"
        defaultValue={[
          'TypeScript',
          'React',
          'Accessibility',
          'Design systems',
          'Internationalization and localization',
          'Testing',
        ]}
      />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(
      canvas.getByRole('toolbar', { name: 'Tags' }),
    ).toBeInTheDocument()
    await expect(
      canvas.getAllByRole('button', { name: /^Remove/ }),
    ).toHaveLength(6)
  },
}

export const Japanese: Story = {
  render: () => (
    <div className="grid w-80 max-w-full gap-2">
      <Label htmlFor="ja-tags">タグ</Label>
      <TagInput
        id="ja-tags"
        defaultValue={['重要']}
        labels={{
          tags: '付けたタグ',
          remove: (tag) => `${tag} を外す`,
          chipHint: 'Backspace か Delete で外せます',
          inputHint: (count) => `${count} 個あります。Enter かカンマで足せます`,
        }}
      />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(
      canvas.getByRole('button', { name: '重要 を外す' }),
    ).toBeInTheDocument()
    await expect(
      canvas.getByRole('toolbar', { name: '付けたタグ' }),
    ).toBeInTheDocument()
  },
}

export const Disabled: Story = {
  render: () => (
    <div className="grid w-80 max-w-full gap-2">
      <Label htmlFor="disabled-tags">Labels</Label>
      <TagInput id="disabled-tags" defaultValue={['archived']} disabled />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(
      canvas.getByRole('combobox', { name: 'Labels' }),
    ).toBeDisabled()
  },
}

export const Invalid: Story = {
  render: () => (
    <div className="grid w-80 max-w-full gap-2">
      <Label htmlFor="invalid-tags">Labels</Label>
      <TagInput
        id="invalid-tags"
        aria-invalid
        aria-describedby="invalid-tags-error"
      />
      <p id="invalid-tags-error" className="text-sm text-destructive">
        Add at least one label.
      </p>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const input = canvas.getByRole('combobox', { name: 'Labels' })
    await expect(input).toHaveAttribute('aria-invalid', 'true')
    await expect(input).toHaveAccessibleDescription(/Add at least one label/)
  },
}
