import { Fragment, useState } from 'react'
import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { expect, fn, userEvent, waitFor, within } from 'storybook/test'
import { Button } from '@/components/ui/button'
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
  type CommandSection,
} from '@/components/ui/command'
import { CommandGuide } from './guides/CommandGuide'

const SECTIONS: CommandSection[] = [
  {
    heading: 'Suggestions',
    items: [
      { value: 'calendar', label: 'Calendar' },
      { value: 'emoji', label: 'Search Emoji', keywords: ['smiley'] },
      { value: 'calculator', label: 'Calculator' },
    ],
  },
  {
    heading: 'Settings',
    items: [
      { value: 'profile', label: 'Profile' },
      { value: 'billing', label: 'Billing', disabled: true },
    ],
  },
]

function Palette({ onSelect }: { onSelect?: (value: string) => void }) {
  return (
    <Command items={SECTIONS} className="w-80 rounded-lg border shadow-md">
      <CommandInput
        aria-label="Command"
        placeholder="Type a command or search..."
      />
      <CommandEmpty>No results found.</CommandEmpty>
      <CommandList>
        {(section: CommandSection, index: number) => (
          <Fragment key={section.heading}>
            {index > 0 && <CommandSeparator />}
            <CommandGroup section={section}>
              {(entry) => (
                <CommandItem
                  key={entry.value}
                  value={entry}
                  onSelect={() => onSelect?.(entry.value)}
                >
                  {entry.label}
                  {entry.value === 'profile' && (
                    <CommandShortcut>⌘P</CommandShortcut>
                  )}
                </CommandItem>
              )}
            </CommandGroup>
          </Fragment>
        )}
      </CommandList>
    </Command>
  )
}

const meta = {
  title: 'UI/Command',
  parameters: { layout: 'centered' },
} satisfies Meta

export default meta
type Story = StoryObj

export const Guidelines: Story = {
  parameters: { layout: 'fullscreen' },
  render: () => <CommandGuide />,
}

export const Default: Story = {
  render: () => <Palette />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(
      canvas.getByRole('combobox', { name: 'Command' }),
    ).toBeVisible()
    await expect(canvas.getAllByRole('option')).toHaveLength(5)
    await expect(
      canvas.getByRole('option', { name: 'Billing' }),
    ).toHaveAttribute('aria-disabled', 'true')
  },
}

const onSelect = fn()

export const Keyboard: Story = {
  render: () => <Palette onSelect={onSelect} />,
  play: async ({ canvasElement }) => {
    onSelect.mockClear()
    const canvas = within(canvasElement)
    const input = canvas.getByRole('combobox', { name: 'Command' })
    await userEvent.click(input)
    await userEvent.type(input, 'smil')
    await waitFor(() => expect(canvas.getAllByRole('option')).toHaveLength(1))
    await userEvent.clear(input)
    await userEvent.type(input, 'calc')
    await waitFor(() =>
      expect(
        canvas.getByRole('option', { name: 'Calculator' }),
      ).toHaveAttribute('data-highlighted'),
    )
    await userEvent.keyboard('{Enter}')
    await expect(onSelect).toHaveBeenCalledWith('calculator')
    await expect(input).toHaveValue('calc')
    await userEvent.clear(input)
    await userEvent.keyboard('{ArrowDown}')
    await waitFor(() =>
      expect(
        canvas.getByRole('option', { name: 'Search Emoji' }),
      ).toHaveAttribute('data-highlighted'),
    )
  },
}

export const NoResults: Story = {
  render: () => <Palette />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.type(
      canvas.getByRole('combobox', { name: 'Command' }),
      'zzz',
    )
    await waitFor(() =>
      expect(canvas.getByText('No results found.')).toBeVisible(),
    )
    await expect(canvas.queryAllByRole('option')).toHaveLength(0)
  },
}

function CommandDialogExample() {
  const [open, setOpen] = useState(false)
  return (
    <>
      <Button variant="outline" onClick={() => setOpen(true)}>
        Open palette
      </Button>
      <CommandDialog open={open} onOpenChange={setOpen}>
        <Command items={SECTIONS}>
          <CommandInput
            aria-label="Command"
            placeholder="Type a command or search..."
          />
          <CommandEmpty>No results found.</CommandEmpty>
          <CommandList>
            {(section: CommandSection) => (
              <CommandGroup key={section.heading} section={section}>
                {(entry) => (
                  <CommandItem
                    key={entry.value}
                    value={entry}
                    onSelect={() => setOpen(false)}
                  />
                )}
              </CommandGroup>
            )}
          </CommandList>
        </Command>
      </CommandDialog>
    </>
  )
}

export const InDialog: Story = {
  render: () => <CommandDialogExample />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(canvas.getByRole('button', { name: 'Open palette' }))
    const dialog = await within(document.body).findByRole('dialog', {
      name: 'Command Palette',
    })
    await waitFor(() => expect(dialog).toBeVisible())
    await userEvent.keyboard('prof{Enter}')
    await waitFor(() =>
      expect(
        within(document.body).queryByRole('dialog', {
          name: 'Command Palette',
        }),
      ).not.toBeInTheDocument(),
    )
  },
}
