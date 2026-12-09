import type { CSSProperties } from 'react'

const reel = Array.from({ length: 10 }, (_, digit) => digit)

function LotNumber({ value }: { value: string }) {
  return (
    <span className="home-lot">
      <span className="visually-hidden">{value}</span>
      {[...value].map((char, index) => (
        <span
          className="home-lot__digit"
          key={index}
          aria-hidden="true"
          style={{ '--digit': Number(char), '--n': index } as CSSProperties}
        >
          <span className="home-lot__reel">
            {reel.map((digit) => (
              <span key={digit}>{digit}</span>
            ))}
          </span>
        </span>
      ))}
    </span>
  )
}

export default LotNumber
