import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect } from 'storybook/test'
import { products } from '../catalog/products.ts'
import ProductCard from './ProductCard.tsx'

const product = products[0]

const meta = {
  title: 'EMPORIUM/Components/ProductCard',
  component: ProductCard,
  args: { product },
  argTypes: { product: { control: false } },
  decorators: [
    (Story, { args }) => (
      <div style={{ maxWidth: args.variant === 'showcase' ? '60rem' : '24rem' }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof ProductCard>

export default meta

type Story = StoryObj<typeof meta>

export const Standard: Story = {
  play: async ({ canvas }) => {
    await expect(await canvas.findByRole('link', { name: product.name })).toHaveAttribute(
      'href',
      `/emporium/products/${product.slug}`,
    )
  },
}

export const Feature: Story = {
  args: { variant: 'feature' },
}

export const Showcase: Story = {
  args: { variant: 'showcase' },
}

export const LongName: Story = {
  args: { product: { ...product, name: 'The Ceremonial Astrolabe of the Northern Cartographers' } },
}
