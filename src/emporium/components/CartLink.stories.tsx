import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, fn } from 'storybook/test'
import StoryCart from '../../../.storybook/StoryCart.tsx'
import { products } from '../catalog/products.ts'
import CartLink from './CartLink.tsx'

const openBag = fn()

const meta = {
  title: 'EMPORIUM/Components/CartLink',
  component: CartLink,
} satisfies Meta<typeof CartLink>

export default meta

type Story = StoryObj<typeof meta>

export const Empty: Story = {
  render: () => (
    <StoryCart onOpenBag={openBag}>
      <CartLink />
    </StoryCart>
  ),
  play: async ({ canvas, userEvent }) => {
    openBag.mockClear()
    await userEvent.click(await canvas.findByRole('button', { name: 'Bag, 0 items' }))
    await expect(openBag).toHaveBeenCalledOnce()
  },
}

export const WithItems: Story = {
  render: () => (
    <StoryCart slugs={products.slice(0, 3).map(({ slug }) => slug)}>
      <CartLink />
    </StoryCart>
  ),
}
