import './swatches.css'

export interface Token {
  token: string
  use: string
}

function Swatches({ tokens }: { tokens: readonly Token[] }) {
  return (
    <ul className="swatches">
      {tokens.map(({ token, use }) => (
        <li key={token}>
          <span className="swatches__chip" style={{ background: `var(${token})` }} />
          <code>{token}</code>
          <span>{use}</span>
        </li>
      ))}
    </ul>
  )
}

export default Swatches
