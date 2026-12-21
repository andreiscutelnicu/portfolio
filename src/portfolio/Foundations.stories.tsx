import type { Meta, StoryObj } from '@storybook/react-vite'
import Swatches, { type Token } from '../../.storybook/Swatches.tsx'

const roles: readonly Token[] = [
  { token: '--bg', use: 'Page background' },
  { token: '--surface', use: 'Cards and panels' },
  { token: '--surface-sunk', use: 'Recessed areas' },
  { token: '--ink', use: 'Always-dark bands and stripes' },
  { token: '--text', use: 'Body text' },
  { token: '--text-h', use: 'Headings and strong text' },
  { token: '--text-muted', use: 'Secondary text' },
  { token: '--accent', use: 'Signal fills' },
  { token: '--accent-text', use: 'Signal colour that is safe for text' },
  { token: '--on-accent', use: 'Text on signal fills' },
  { token: '--line', use: 'Strong lines and focus' },
  { token: '--line-soft', use: 'Quiet dividers' },
  { token: '--grid-line', use: 'Background grid' },
]

const palette: readonly Token[] = [
  { token: '--neutral-0', use: 'Neutral 0' },
  { token: '--neutral-50', use: 'Neutral 50' },
  { token: '--neutral-100', use: 'Neutral 100' },
  { token: '--neutral-150', use: 'Neutral 150' },
  { token: '--neutral-200', use: 'Neutral 200' },
  { token: '--neutral-300', use: 'Neutral 300' },
  { token: '--neutral-400', use: 'Neutral 400' },
  { token: '--neutral-500', use: 'Neutral 500' },
  { token: '--neutral-600', use: 'Neutral 600' },
  { token: '--neutral-700', use: 'Neutral 700' },
  { token: '--neutral-800', use: 'Neutral 800' },
  { token: '--neutral-850', use: 'Neutral 850' },
  { token: '--neutral-900', use: 'Neutral 900' },
  { token: '--neutral-950', use: 'Neutral 950' },
  { token: '--neutral-1000', use: 'Neutral 1000' },
  { token: '--signal', use: 'Signal' },
  { token: '--ochre', use: 'Ochre' },
]

const meta = {
  title: 'Portfolio/Foundations',
  parameters: { pageClass: 'portfolio-page' },
} satisfies Meta

export default meta

type Story = StoryObj<typeof meta>

export const ColourRoles: Story = {
  parameters: { docs: { description: { story: 'What components use. Most roles change with the light and dark themes.' } } },
  render: () => <Swatches tokens={roles} />,
}

export const Palette: Story = {
  parameters: { docs: { description: { story: 'The raw values behind the roles.' } } },
  render: () => <Swatches tokens={palette} />,
}
