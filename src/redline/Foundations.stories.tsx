import type { Meta, StoryObj } from '@storybook/react-vite'
import Swatches, { type Token } from '../../.storybook/Swatches.tsx'

const roles: readonly Token[] = [
  { token: '--redline-ground', use: 'Section background' },
  { token: '--redline-surface', use: 'Raised areas' },
  { token: '--redline-text', use: 'Main text' },
  { token: '--redline-text-soft', use: 'Paragraphs on dark' },
  { token: '--redline-text-muted', use: 'Secondary text' },
  { token: '--redline-signal', use: 'Signal red, graphics only' },
  { token: '--redline-signal-strong', use: 'Bright signal for thin graphics' },
  { token: '--redline-signal-text', use: 'Red that is safe for text' },
  { token: '--redline-focus-ring', use: 'Keyboard focus' },
  { token: '--redline-border', use: 'Hairlines' },
  { token: '--redline-border-control', use: 'Fields and buttons' },
]

const darkOnly = ['--redline-text-soft', '--redline-border-control']

const palette: readonly Token[] = [
  { token: '--redline-obsidian', use: 'Obsidian' },
  { token: '--redline-graphite', use: 'Graphite' },
  { token: '--redline-cold-white', use: 'Cold white' },
  { token: '--redline-plate-white', use: 'Plate white' },
  { token: '--redline-red', use: 'Red' },
  { token: '--redline-red-bright', use: 'Red bright' },
  { token: '--redline-red-ink', use: 'Red ink' },
]

const meta = {
  title: 'REDLINE/Foundations',
  parameters: { pageClass: 'redline-page' },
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

export const LightSheetRoles: Story = {
  parameters: { docs: { description: { story: 'The same roles inside the light Anatomy section.' } } },
  render: () => (
    <div className="redline-anatomy">
      <Swatches tokens={roles.filter(({ token }) => !darkOnly.includes(token))} />
    </div>
  ),
}
