import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect } from 'storybook/test'
import SearchButton from './SearchButton.tsx'

const meta = {
  title: 'EMPORIUM/Components/SearchButton',
  component: SearchButton,
} satisfies Meta<typeof SearchButton>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const OpensSearch: Story = {
  tags: ['!autodocs'],
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(await canvas.findByRole('button', { name: /Search the register/ }))
    await expect(await canvas.findByRole('combobox')).toHaveFocus()
  },
}
