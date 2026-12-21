import type { Meta, StoryObj } from '@storybook/react-vite'
import PageIntro from './PageIntro.tsx'

const meta = {
  title: 'EMPORIUM/Components/PageIntro',
  component: PageIntro,
  args: { eyebrow: 'Your bag', title: 'Set aside for you' },
} satisfies Meta<typeof PageIntro>

export default meta

type Story = StoryObj<typeof meta>

export const TitleOnly: Story = {}

export const WithLede: Story = {
  args: { children: <p>Each lot is held in your name for seven days.</p> },
}

export const LongTitle: Story = {
  args: { title: 'Every artefact currently held by the house, from every room' },
}
