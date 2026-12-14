import type { CSSProperties } from 'react'

const DIGITS = Array.from({ length: 10 }, (_, digit) => digit)

function LabDigitReel({ value }: { value: string }) {
  return (
    <span className="lab-reel">
      <span className="lab-sr-only">{value}</span>
      {Array.from(value, (character, index) => (
        <span className="lab-reel__digit" key={index} aria-hidden="true">
          <span className="lab-reel__strip" style={{ '--digit': Number(character), '--n': index } as CSSProperties}>
            {DIGITS.map((digit) => (
              <span key={digit}>{digit}</span>
            ))}
          </span>
        </span>
      ))}
    </span>
  )
}

export default LabDigitReel
