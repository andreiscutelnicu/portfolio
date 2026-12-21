import type { Meta, StoryObj } from '@storybook/react-vite'
import './foundations.css'

const colours = [
  { token: '--emporium-white', use: 'Main ground' },
  { token: '--emporium-silver', use: 'Product plates and surfaces' },
  { token: '--emporium-gold', use: 'Ornament only, never text' },
  { token: '--emporium-gold-ink', use: 'Gold text and labels' },
  { token: '--emporium-purple', use: 'Actions and selected state' },
  { token: '--emporium-violet', use: 'Hover' },
  { token: '--emporium-charcoal', use: 'Body text' },
  { token: '--emporium-ash', use: 'Secondary text' },
  { token: '--emporium-hairline', use: 'Gold hairlines' },
  { token: '--emporium-rule', use: 'Neutral rules' },
] as const

const meta = {
  title: 'Foundations',
} satisfies Meta

export default meta

type Story = StoryObj<typeof meta>

export const Colour: Story = {
  render: () => (
    <ul className="swatches">
      {colours.map(({ token, use }) => (
        <li key={token}>
          <span className="swatches__chip" style={{ background: `var(${token})` }} />
          <code>{token}</code>
          <span className="swatches__use">{use}</span>
        </li>
      ))}
    </ul>
  ),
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
