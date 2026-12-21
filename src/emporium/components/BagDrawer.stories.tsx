import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect } from 'storybook/test'
import StoryCart from '../../../.storybook/StoryCart.tsx'
import { products } from '../catalog/products.ts'
import BagDrawer from './BagDrawer.tsx'

const [first, second] = products

const meta = {
  title: 'EMPORIUM/Components/BagDrawer',
  component: BagDrawer,
  parameters: {
    layout: 'fullscreen',
    docs: { story: { inline: false, height: '720px' } },
  },
} satisfies Meta<typeof BagDrawer>

export default meta

type Story = StoryObj<typeof meta>

export const Empty: Story = {
  render: () => (
    <StoryCart bagOpen>
      <BagDrawer />
    </StoryCart>
  ),
}

export const WithItems: Story = {
  render: () => (
    <StoryCart bagOpen slugs={[first.slug, second.slug]}>
      <BagDrawer />
    </StoryCart>
  ),
}

export const RemovesALot: Story = {
  tags: ['!autodocs'],
  render: WithItems.render,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(await canvas.findByRole('button', { name: `Remove ${first.name}` }))
    await expect(canvas.queryByRole('heading', { name: first.name })).not.toBeInTheDocument()
    await expect(canvas.getByRole('heading', { name: second.name })).toBeInTheDocument()
    await expect(canvas.getByText('1 lot reserved')).toBeVisible()
  },
}
