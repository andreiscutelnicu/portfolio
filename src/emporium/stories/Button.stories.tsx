import type { Meta, StoryObj } from '@storybook/react-vite'
import { Link } from 'react-router'
import { paths } from '../app/paths.ts'

const meta = {
  title: 'Components/Button',
  parameters: {
    docs: {
      description: {
        component:
          'A CSS class, `emporium-button`, for buttons and links. The `emporium-button--ghost` variant is styled for links only.',
      },
    },
  },
} satisfies Meta

export default meta

type Story = StoryObj<typeof meta>

export const Primary: Story = {
  render: () => (
    <button className="emporium-button" type="button">
      Reserve this lot
    </button>
  ),
}

export const PrimaryLink: Story = {
  render: () => (
    <Link className="emporium-button" to={paths.checkout}>
      Proceed to checkout
    </Link>
  ),
}

export const GhostLink: Story = {
  render: () => (
    <Link className="emporium-button emporium-button--ghost" to={paths.allProducts}>
      Browse the artefacts
    </Link>
  ),
}
