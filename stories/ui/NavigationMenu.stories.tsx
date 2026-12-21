import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { expect, userEvent, waitFor, within } from 'storybook/test'
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from '@/components/ui/navigation-menu'
import { NavigationMenuGuide } from './guides/NavigationMenuGuide'

const meta = {
  title: 'UI/NavigationMenu',
  component: NavigationMenu,
  parameters: { layout: 'centered' },
} satisfies Meta<typeof NavigationMenu>

export default meta
type Story = StoryObj<typeof meta>

export const Guidelines: Story = {
  parameters: { layout: 'fullscreen' },
  render: () => <NavigationMenuGuide />,
}

const PRODUCTS = [
  { title: 'Analytics', text: 'See how people use your product.' },
  { title: 'Billing', text: 'Send invoices and take payments.' },
  { title: 'Support', text: 'Answer questions in one inbox.' },
]

const DOCS = [
  { title: 'Getting started', text: 'Install and run your first screen.' },
  { title: 'Components', text: 'Every part, with rules and code.' },
]

function Panel({ items }: { items: { title: string; text: string }[] }) {
  return (
    <ul className="grid w-72 gap-1 sm:w-96 sm:grid-cols-2">
      {items.map((item) => (
        <li key={item.title}>
          <NavigationMenuLink href="#" className="flex-col items-start gap-1">
            <span className="font-medium">{item.title}</span>
            <span className="text-muted-foreground">{item.text}</span>
          </NavigationMenuLink>
        </li>
      ))}
    </ul>
  )
}

function SiteNav() {
  return (
    <NavigationMenu aria-label="Main">
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuTrigger>Products</NavigationMenuTrigger>
          <NavigationMenuContent>
            <Panel items={PRODUCTS} />
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuTrigger>Docs</NavigationMenuTrigger>
          <NavigationMenuContent>
            <Panel items={DOCS} />
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuLink href="#" active>
            Pricing
          </NavigationMenuLink>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  )
}

export const Default: Story = {
  render: () => <SiteNav />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByRole('navigation', { name: 'Main' })).toBeVisible()
    const products = canvas.getByRole('button', { name: 'Products' })
    const docs = canvas.getByRole('button', { name: 'Docs' })
    await expect(canvas.getByRole('link', { name: 'Pricing' })).toHaveAttribute(
      'aria-current',
      'page',
    )
    await userEvent.tab()
    await expect(products).toHaveFocus()
    await userEvent.keyboard('{ArrowRight}')
    await expect(docs).toHaveFocus()
    await userEvent.keyboard('{Enter}')
    await waitFor(() => expect(docs).toHaveAttribute('aria-expanded', 'true'))
    const body = within(document.body)
    const link = await body.findByRole('link', { name: /Getting started/ })
    await waitFor(() => expect(link).toBeVisible())
    await userEvent.tab()
    await waitFor(() => expect(link).toHaveFocus())
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(docs).toHaveAttribute('aria-expanded', 'false'))
    await waitFor(() => expect(docs).toHaveFocus())
  },
}

export const ArrowDownOpens: Story = {
  render: () => <SiteNav />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const products = canvas.getByRole('button', { name: 'Products' })
    products.focus()
    await userEvent.keyboard('{ArrowDown}')
    await waitFor(() =>
      expect(products).toHaveAttribute('aria-expanded', 'true'),
    )
    await waitFor(() =>
      expect(
        within(document.body).getByRole('link', { name: /Analytics/ }),
      ).toBeVisible(),
    )
  },
}
