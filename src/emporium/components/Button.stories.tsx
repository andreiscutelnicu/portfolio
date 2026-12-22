import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, fn } from 'storybook/test'
import Button from './Button.tsx'

const meta = {
  title: 'EMPORIUM/Components/Button',
  component: Button,
  args: { children: 'Reserve this lot', onClick: fn() },
  argTypes: { variant: { control: 'inline-radio', options: ['primary', 'outline'] } },
  decorators: [(Story) => <div className="story-inline"><Story /></div>],
} satisfies Meta<typeof Button>

export default meta

type Story = StoryObj<typeof meta>

export const Primary: Story = {
  play: async ({ args, canvas, userEvent }) => {
    const button = await canvas.findByRole('button', { name: 'Reserve this lot' })
    await expect(button).toHaveAttribute('type', 'button')
    await userEvent.click(button)
    await expect(args.onClick).toHaveBeenCalledOnce()
  },
}

export const Outline: Story = {
  args: { variant: 'outline' },
}
