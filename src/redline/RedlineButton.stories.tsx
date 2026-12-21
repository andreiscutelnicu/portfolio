import type { Meta, StoryObj } from '@storybook/react-vite'
import RedlineButton from './RedlineButton.tsx'

const meta = {
  title: 'REDLINE/Components/Button',
  component: RedlineButton,
  parameters: { pageClass: 'redline-page' },
} satisfies Meta<typeof RedlineButton>

export default meta

type Story = StoryObj<typeof meta>

export const Link: Story = {
  args: { children: 'Request early access', href: '#early-access' },
}

export const Submit: Story = {
  args: { children: 'Request access', type: 'submit' },
}
