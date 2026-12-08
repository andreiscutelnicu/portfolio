import { useId } from 'react'

const studs = [44, 62, 80, 98, 116]

function DoorLeaf({ side }: { side: 'left' | 'right' }) {
  const id = useId()
  const ivory = `${id}-ivory`
  const gilt = `${id}-gilt`

  return (
    <div className={`home-leaf home-leaf--${side}`}>
      <svg className="home-leaf__art" viewBox="0 0 150 510" preserveAspectRatio="none" aria-hidden="true" focusable="false">
        <defs>
          <linearGradient id={ivory} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#fdfcfa" />
            <stop offset="0.85" stopColor="#f3f1ec" />
            <stop offset="1" stopColor="#e6e2da" />
          </linearGradient>
          <linearGradient id={gilt} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#8c6a1f" />
            <stop offset="0.35" stopColor="#c5a04a" />
            <stop offset="0.5" stopColor="#ebd89b" />
            <stop offset="0.7" stopColor="#c5a04a" />
            <stop offset="1" stopColor="#9a7426" />
          </linearGradient>
        </defs>
        <rect width="150" height="510" fill={`url(#${ivory})`} />
        <g fill="none" stroke={`url(#${gilt})`}>
          <rect x="9" y="9" width="132" height="492" strokeWidth="2" />
          <rect x="15" y="15" width="120" height="480" strokeWidth="0.6" />
          <circle cx="75" cy="92" r="30" strokeWidth="1.4" />
          <circle cx="75" cy="92" r="22" strokeWidth="0.6" />
          <path d="M75 62V122M45 92H105M54 71L96 113M96 71L54 113" strokeWidth="0.6" />
          <rect x="28" y="146" width="94" height="196" strokeWidth="1.6" />
          <rect x="36" y="154" width="78" height="180" strokeWidth="0.6" />
          <path d="M75 196L93 244L75 292L57 244Z" strokeWidth="1.2" />
          <path d="M75 216L84 244L75 272L66 244Z" strokeWidth="0.6" />
          <rect x="28" y="372" width="94" height="104" strokeWidth="1.6" />
          <rect x="36" y="380" width="78" height="88" strokeWidth="0.6" />
          <circle cx="132" cy="352" r="9" strokeWidth="2" />
        </g>
        <g fill={`url(#${gilt})`}>
          {studs.map((x) => (
            <circle key={`t${x}`} cx={x - 6} cy="146" r="2" />
          ))}
          {studs.map((x) => (
            <circle key={`b${x}`} cx={x - 6} cy="476" r="2" />
          ))}
          <rect x="128" y="334" width="8" height="10" />
          <circle cx="75" cy="92" r="4" />
        </g>
      </svg>
      <span className="home-leaf__shade" aria-hidden="true" />
    </div>
  )
}

export default DoorLeaf
