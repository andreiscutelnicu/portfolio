import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, fn } from 'storybook/test'
import { products } from '../catalog/products.ts'
import SearchPalette from './SearchPalette.tsx'

const product = products[0]

const meta = {
  title: 'EMPORIUM/Components/SearchPalette',
  component: SearchPalette,
  args: { open: true, onClose: fn() },
  parameters: {
    layout: 'fullscreen',
    docs: { story: { inline: false, height: '720px' } },
  },
} satisfies Meta<typeof SearchPalette>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Results: Story = {
  tags: ['!autodocs'],
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.type(await canvas.findByRole('combobox'), product.name)
    await expect(canvas.getAllByRole('option')[0]).toHaveTextContent(product.name)
    await expect(args.onClose).not.toHaveBeenCalled()
  },
}

export const NoResults: Story = {
  tags: ['!autodocs'],
  play: async ({ canvas, userEvent }) => {
    await userEvent.type(await canvas.findByRole('combobox'), 'zzzz')
    await expect(canvas.getByText(/Nothing in the register answers/)).toBeVisible()
  },
}

export const ChoosesWithTheKeyboard: Story = {
  tags: ['!autodocs'],
  play: async ({ args, canvas, userEvent }) => {
    const input = await canvas.findByRole('combobox')
    await userEvent.type(input, '{ArrowDown}')
    await expect(canvas.getAllByRole('option')[1]).toHaveAttribute('aria-selected', 'true')
    await userEvent.type(input, '{Enter}')
    await expect(args.onClose).toHaveBeenCalled()
  },
}
