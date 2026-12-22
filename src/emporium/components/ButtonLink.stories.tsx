import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect } from 'storybook/test'
import { paths } from '../app/paths.ts'
import ButtonLink from './ButtonLink.tsx'

const meta = {
  title: 'EMPORIUM/Components/ButtonLink',
  component: ButtonLink,
  args: { children: 'Browse the artefacts', to: paths.allProducts },
  argTypes: { variant: { control: 'inline-radio', options: ['primary', 'outline'] } },
  decorators: [(Story) => <div className="story-inline"><Story /></div>],
} satisfies Meta<typeof ButtonLink>

export default meta

type Story = StoryObj<typeof meta>

export const Primary: Story = {
  play: async ({ canvas }) => {
    await expect(await canvas.findByRole('link', { name: 'Browse the artefacts' })).toHaveAttribute(
      'href',
      '/emporium/collections/all',
    )
  },
}

export const Outline: Story = {
  args: { variant: 'outline' },
}
