import type { Meta, StoryObj } from '@storybook/react-vite'
import { products } from '../catalog/products.ts'
import ProductImage from './ProductImage.tsx'

const meta = {
  title: 'EMPORIUM/Components/ProductImage',
  component: ProductImage,
  args: { image: products[0].images[0], sizes: '320px' },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: '20rem' }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof ProductImage>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Priority: Story = {
  args: { priority: true },
}
