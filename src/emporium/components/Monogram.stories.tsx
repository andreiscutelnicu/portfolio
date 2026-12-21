import type { Meta, StoryObj } from '@storybook/react-vite'
import Monogram from './Monogram.tsx'

const meta = {
  title: 'EMPORIUM/Components/Monogram',
  component: Monogram,
  decorators: [
    (Story) => (
      <div style={{ width: '4rem', color: 'var(--emporium-gold-ink)' }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Monogram>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}
