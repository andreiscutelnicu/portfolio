import type { Meta, StoryObj } from '@storybook/react-vite'
import Swatches, { type Token } from '../../.storybook/Swatches.tsx'

const roles: readonly Token[] = [
  { token: '--aden-ground', use: 'Page background' },
  { token: '--aden-surface', use: 'Paper sections' },
  { token: '--aden-surface-dark', use: 'Night sections' },
  { token: '--aden-surface-footer', use: 'Footer' },
  { token: '--aden-text', use: 'Main text' },
  { token: '--aden-text-body', use: 'Paragraphs' },
  { token: '--aden-text-muted', use: 'Secondary text' },
  { token: '--aden-text-quiet', use: 'Small print' },
  { token: '--aden-text-display', use: 'Emphasis in headings' },
  { token: '--aden-text-accent', use: 'Ochre labels' },
  { token: '--aden-on-dark', use: 'Text on night sections' },
  { token: '--aden-on-dark-muted', use: 'Secondary text on night sections' },
  { token: '--aden-on-dark-accent', use: 'Gold on night sections' },
  { token: '--aden-on-dark-emphasis', use: 'Emphasis in headings on night sections' },
  { token: '--aden-on-image', use: 'Text over photographs' },
  { token: '--aden-highlight', use: 'Hover and marks on dark' },
  { token: '--aden-on-highlight', use: 'Text on the highlight' },
  { token: '--aden-focus-ring', use: 'Focus on light sections' },
  { token: '--aden-border', use: 'Hairlines on light sections' },
  { token: '--aden-border-accent', use: 'Ochre lines' },
  { token: '--aden-border-on-dark', use: 'Header lines' },
  { token: '--aden-border-on-dark-subtle', use: 'Quiet lines on night sections' },
  { token: '--aden-ornament', use: 'Marks and decoration' },
]

const palette: readonly Token[] = [
  { token: '--aden-ink', use: 'Ink' },
  { token: '--aden-limestone', use: 'Limestone' },
  { token: '--aden-paper', use: 'Paper' },
  { token: '--aden-bone', use: 'Bone' },
  { token: '--aden-gold', use: 'Gold' },
  { token: '--aden-brass', use: 'Brass' },
  { token: '--aden-sand', use: 'Sand' },
  { token: '--aden-ochre', use: 'Ochre' },
  { token: '--aden-ochre-deep', use: 'Ochre deep' },
  { token: '--aden-olive-mid', use: 'Olive mid' },
  { token: '--aden-olive-deep', use: 'Olive deep' },
  { token: '--aden-lichen', use: 'Lichen' },
  { token: '--aden-basalt', use: 'Basalt' },
  { token: '--aden-night', use: 'Night' },
  { token: '--aden-abyss', use: 'Abyss' },
]

const meta = {
  title: 'Aden/Foundations',
  parameters: { pageClass: 'aden-page' },
} satisfies Meta

export default meta

type Story = StoryObj<typeof meta>

export const ColourRoles: Story = {
  parameters: { docs: { description: { story: 'What components use.' } } },
  render: () => <Swatches tokens={roles} />,
}

export const Palette: Story = {
  parameters: { docs: { description: { story: 'The raw values behind the roles.' } } },
  render: () => <Swatches tokens={palette} />,
}
