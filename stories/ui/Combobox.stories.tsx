import { Fragment, useState } from 'react'
import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { expect, userEvent, waitFor, within } from 'storybook/test'
import {
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxChipsInput,
  ComboboxCollection,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxGroup,
  ComboboxInput,
  ComboboxItem,
  ComboboxLabel,
  ComboboxList,
  ComboboxSeparator,
  ComboboxValue,
  useComboboxAnchor,
} from '@/components/ui/combobox'
import { Field, FieldError, FieldLabel } from '@/components/ui/field'
import { ComboboxGuide } from './guides/ComboboxGuide'

const FRAMEWORKS = ['Next.js', 'Remix', 'Astro', 'Nuxt', 'SvelteKit', 'Gatsby']

const meta = {
  title: 'UI/Combobox',
  parameters: { layout: 'centered' },
} satisfies Meta

export default meta
type Story = StoryObj

export const Guidelines: Story = {
  parameters: { layout: 'fullscreen' },
  render: () => <ComboboxGuide />,
}

function Single({
  showClear = false,
  disabled = false,
  invalid = false,
  defaultValue = null,
  empty = 'No framework found.',
}: {
  showClear?: boolean
  disabled?: boolean
  invalid?: boolean
  defaultValue?: string | null
  empty?: string
}) {
  return (
    <Field data-invalid={invalid || undefined} className="w-64">
      <FieldLabel htmlFor="framework">Framework</FieldLabel>
      <Combobox
        items={FRAMEWORKS}
        defaultValue={defaultValue}
        disabled={disabled}
      >
        <ComboboxInput
          id="framework"
          placeholder="Select a framework"
          showClear={showClear}
          disabled={disabled}
          aria-invalid={invalid || undefined}
        />
        <ComboboxContent>
          <ComboboxEmpty>{empty}</ComboboxEmpty>
          <ComboboxList aria-label="Framework">
            {(item: string) => (
              <ComboboxItem key={item} value={item}>
                {item}
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
      {invalid && <FieldError>Choose a framework.</FieldError>}
    </Field>
  )
}

export const Default: Story = {
  render: () => <Single />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const input = canvas.getByRole('combobox', { name: 'Framework' })
    await userEvent.tab()
    await expect(input).toHaveFocus()
    await userEvent.keyboard('{ArrowDown}')
    const body = within(document.body)
    const listbox = await body.findByRole('listbox')
    await waitFor(() => expect(listbox).toBeVisible())
    await expect(within(listbox).getAllByRole('option')).toHaveLength(6)
    await userEvent.keyboard('{Escape}')
    await waitFor(() =>
      expect(body.queryByRole('listbox')).not.toBeInTheDocument(),
    )
    await userEvent.type(input, 'ne')
    await waitFor(() =>
      expect(
        within(body.getByRole('listbox')).getAllByRole('option'),
      ).toHaveLength(1),
    )
    await userEvent.keyboard('{ArrowDown}')
    await waitFor(() =>
      expect(body.getByRole('option', { name: 'Next.js' })).toHaveAttribute(
        'data-highlighted',
      ),
    )
    await userEvent.keyboard('{Enter}')
    await waitFor(() => expect(input).toHaveValue('Next.js'))
    await waitFor(() =>
      expect(body.queryByRole('listbox')).not.toBeInTheDocument(),
    )
  },
}

export const ArrowKeys: Story = {
  render: () => <Single />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const input = canvas.getByRole('combobox', { name: 'Framework' })
    input.focus()
    await userEvent.keyboard('{ArrowDown}')
    const body = within(document.body)
    await body.findByRole('listbox')
    const highlighted = () =>
      document
        .querySelector('[data-slot=combobox-item][data-highlighted]')
        ?.textContent?.trim()
    await waitFor(() => expect(highlighted()).toBe('Next.js'))
    await userEvent.keyboard('{ArrowDown}{ArrowDown}')
    await waitFor(() => expect(highlighted()).toBe('Astro'))
    await userEvent.keyboard('{ArrowUp}')
    await waitFor(() => expect(highlighted()).toBe('Remix'))
    await userEvent.keyboard('{Enter}')
    await waitFor(() => expect(input).toHaveValue('Remix'))
  },
}

export const WithClear: Story = {
  render: () => <Single showClear defaultValue="Astro" />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const input = canvas.getByRole('combobox', { name: 'Framework' })
    await expect(input).toHaveValue('Astro')
    await userEvent.click(canvas.getByRole('button', { name: 'Clear' }))
    await waitFor(() => expect(input).toHaveValue(''))
  },
}

export const Empty: Story = {
  render: () => <Single empty="No framework matches." />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const input = canvas.getByRole('combobox', { name: 'Framework' })
    await userEvent.click(input)
    await userEvent.type(input, 'zzz')
    await waitFor(() =>
      expect(
        within(document.body).getByText('No framework matches.'),
      ).toBeVisible(),
    )
    await expect(within(document.body).queryAllByRole('option')).toHaveLength(0)
  },
}

export const Disabled: Story = {
  render: () => <Single disabled defaultValue="Nuxt" />,
  play: async ({ canvasElement }) => {
    await expect(
      within(canvasElement).getByRole('combobox', { name: 'Framework' }),
    ).toBeDisabled()
  },
}

export const Invalid: Story = {
  render: () => <Single invalid />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(
      canvas.getByRole('combobox', { name: 'Framework' }),
    ).toHaveAttribute('aria-invalid', 'true')
    await expect(canvas.getByText('Choose a framework.')).toBeVisible()
  },
}

function Multiple() {
  const anchor = useComboboxAnchor()
  const [value, setValue] = useState<string[]>(['Astro'])
  return (
    <Field className="w-72">
      <FieldLabel htmlFor="frameworks">Frameworks</FieldLabel>
      <Combobox
        items={FRAMEWORKS}
        multiple
        value={value}
        onValueChange={setValue}
      >
        <ComboboxChips ref={anchor}>
          <ComboboxValue>
            {(selected: string[]) => (
              <>
                {selected.map((item) => (
                  <ComboboxChip key={item} removeLabel={`Remove ${item}`}>
                    {item}
                  </ComboboxChip>
                ))}
                <ComboboxChipsInput
                  id="frameworks"
                  placeholder={selected.length > 0 ? '' : 'Add frameworks'}
                />
              </>
            )}
          </ComboboxValue>
        </ComboboxChips>
        <ComboboxContent anchor={anchor}>
          <ComboboxEmpty>No framework found.</ComboboxEmpty>
          <ComboboxList aria-label="Frameworks">
            {(item: string) => (
              <ComboboxItem key={item} value={item}>
                {item}
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
      <output data-testid="value" className="sr-only">
        {value.join(',')}
      </output>
    </Field>
  )
}

export const MultipleChips: Story = {
  render: () => <Multiple />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const input = canvas.getByRole('combobox', { name: 'Frameworks' })
    await expect(
      canvas.getByRole('button', { name: 'Remove Astro' }),
    ).toBeInTheDocument()
    await userEvent.click(input)
    await userEvent.type(input, 'rem')
    const body = within(document.body)
    await waitFor(() =>
      expect(
        within(body.getByRole('listbox')).getAllByRole('option'),
      ).toHaveLength(1),
    )
    await userEvent.keyboard('{ArrowDown}{Enter}')
    await waitFor(() =>
      expect(canvas.getByTestId('value')).toHaveTextContent('Astro,Remix'),
    )
    await waitFor(() => expect(input).toHaveValue(''))
    await userEvent.keyboard('{Backspace}')
    await waitFor(() =>
      expect(canvas.getByTestId('value')).toHaveTextContent(/^Astro$/),
    )
    await expect(
      canvas.queryByRole('button', { name: 'Remove Remix' }),
    ).not.toBeInTheDocument()
  },
}

const GROUPS = [
  { value: 'Fruits', items: ['Apple', 'Banana', 'Cherry'] },
  { value: 'Vegetables', items: ['Carrot', 'Leek'] },
]

export const Grouped: Story = {
  render: () => (
    <Field className="w-64">
      <FieldLabel htmlFor="produce">Produce</FieldLabel>
      <Combobox items={GROUPS}>
        <ComboboxInput id="produce" placeholder="Select an item" />
        <ComboboxContent>
          <ComboboxEmpty>Nothing found.</ComboboxEmpty>
          <ComboboxList aria-label="Produce">
            {(group: (typeof GROUPS)[number], index: number) => (
              <Fragment key={group.value}>
                {index > 0 && <ComboboxSeparator />}
                <ComboboxGroup items={group.items}>
                  <ComboboxLabel>{group.value}</ComboboxLabel>
                  <ComboboxCollection>
                    {(item: string) => (
                      <ComboboxItem key={item} value={item}>
                        {item}
                      </ComboboxItem>
                    )}
                  </ComboboxCollection>
                </ComboboxGroup>
              </Fragment>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    </Field>
  ),
  play: async ({ canvasElement }) => {
    const input = within(canvasElement).getByRole('combobox', {
      name: 'Produce',
    })
    input.focus()
    await userEvent.keyboard('{ArrowDown}')
    const body = within(document.body)
    await waitFor(() =>
      expect(body.getByRole('group', { name: 'Vegetables' })).toBeVisible(),
    )
    await userEvent.type(input, 'eek')
    await waitFor(() =>
      expect(body.getByRole('option', { name: 'Leek' })).toBeVisible(),
    )
    await expect(
      body.queryByRole('option', { name: 'Apple' }),
    ).not.toBeInTheDocument()
  },
}
