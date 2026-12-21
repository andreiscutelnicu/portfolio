import type { Meta, StoryObj } from '@storybook/react-vite'
import './foundations.css'

interface Token {
  token: string
  use: string
}

const roles: readonly Token[] = [
  { token: '--emporium-ground', use: 'Page background' },
  { token: '--emporium-surface', use: 'Product plates, footers and summaries' },
  { token: '--emporium-surface-raised', use: 'Panels, fields and tabs' },
  { token: '--emporium-surface-brand', use: 'Purple panels' },
  { token: '--emporium-surface-dark', use: 'Dark scenes' },
  { token: '--emporium-text', use: 'Main text' },
  { token: '--emporium-text-muted', use: 'Secondary text' },
  { token: '--emporium-text-accent', use: 'Gold labels' },
  { token: '--emporium-text-danger', use: 'Error text' },
  { token: '--emporium-on-action', use: 'Text on actions' },
  { token: '--emporium-on-brand', use: 'Text on purple panels' },
  { token: '--emporium-on-brand-accent', use: 'Gold on purple panels' },
  { token: '--emporium-on-dark', use: 'Text on dark scenes' },
  { token: '--emporium-on-dark-accent', use: 'Gold on dark scenes' },
  { token: '--emporium-on-image', use: 'Text over photographs' },
  { token: '--emporium-action', use: 'Buttons, links and selected state' },
  { token: '--emporium-action-hover', use: 'Hover on actions' },
  { token: '--emporium-focus-ring', use: 'Keyboard focus' },
  { token: '--emporium-border', use: 'Gold hairlines' },
  { token: '--emporium-border-subtle', use: 'Neutral dividers' },
  { token: '--emporium-border-accent', use: 'Solid gold lines' },
  { token: '--emporium-border-danger', use: 'Invalid fields' },
  { token: '--emporium-ornament', use: 'Marks and decoration, never text' },
]

const palette: readonly Token[] = [
  { token: '--emporium-white', use: 'White' },
  { token: '--emporium-silver', use: 'Silver' },
  { token: '--emporium-stone', use: 'Stone' },
  { token: '--emporium-ivory', use: 'Ivory' },
  { token: '--emporium-gold', use: 'Champagne gold' },
  { token: '--emporium-gold-light', use: 'Light gold' },
  { token: '--emporium-gold-ink', use: 'Gilt ink' },
  { token: '--emporium-gold-veil', use: 'Translucent gold' },
  { token: '--emporium-purple', use: 'Imperial purple' },
  { token: '--emporium-violet', use: 'Royal violet' },
  { token: '--emporium-charcoal', use: 'Charcoal' },
  { token: '--emporium-ash', use: 'Ash' },
  { token: '--emporium-night', use: 'Night' },
  { token: '--emporium-red', use: 'Red' },
]

function Swatches({ tokens }: { tokens: readonly Token[] }) {
  return (
    <ul className="swatches">
      {tokens.map(({ token, use }) => (
        <li key={token}>
          <span className="swatches__chip" style={{ background: `var(${token})` }} />
          <code>{token}</code>
          <span className="swatches__use">{use}</span>
        </li>
      ))}
    </ul>
  )
}

const meta = {
  title: 'Foundations',
} satisfies Meta

export default meta

type Story = StoryObj<typeof meta>

export const ColourRoles: Story = {
  parameters: { docs: { description: { story: 'What components use.' } } },
  render: () => <Swatches tokens={roles} />,
}

export const Palette: Story = {
  parameters: {
    docs: { description: { story: 'The raw values behind the roles. Only artwork uses these directly.' } },
  },
  render: () => <Swatches tokens={palette} />,
}

export const Typography: Story = {
  render: () => (
    <div className="emporium-section">
      <p className="emporium-label">Label · Inter</p>
      <p className="emporium-intro__title">Display · Cinzel</p>
      <p className="emporium-section__title">Section title · Cinzel</p>
      <p>Body · Inter. Every artefact is entered in the register before it leaves the house.</p>
    </div>
  ),
}
