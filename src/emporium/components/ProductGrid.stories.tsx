import type { Meta, StoryObj } from '@storybook/react-vite'
import { products } from '../catalog/products.ts'
import ProductGrid from './ProductGrid.tsx'

const meta = {
  title: 'EMPORIUM/Components/ProductGrid',
  component: ProductGrid,
  args: { products: products.slice(0, 6) },
  argTypes: { products: { control: false } },
} satisfies Meta<typeof ProductGrid>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const SingleProduct: Story = {
  args: { products: products.slice(0, 1) },
}
