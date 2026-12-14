import type { SpecimenKind } from './labCase.ts'

function Shape({ kind }: { kind: SpecimenKind }) {
  switch (kind) {
    case 'cube':
      return (
        <>
          <path d="M100 50 L156 82 L100 114 L44 82 Z" fill="#fbf7ec" />
          <path d="M44 82 L100 114 V196 L44 164 Z" fill="#8c877d" />
          <path d="M156 82 L100 114 V196 L156 164 Z" fill="#3a3834" />
          <path d="M100 114 V196 M44 82 L100 114 L156 82" fill="none" stroke="#fefaf0" strokeOpacity="0.5" />
        </>
      )
    case 'cone':
      return (
        <>
          <defs>
            <linearGradient id="lab-specimen-cone" x1="0" x2="1">
              <stop offset="0" stopColor="#fbf7ec" />
              <stop offset="0.45" stopColor="#a39d92" />
              <stop offset="1" stopColor="#24221f" />
            </linearGradient>
          </defs>
          <path d="M100 40 L160 182 A60 16 0 0 1 40 182 Z" fill="url(#lab-specimen-cone)" />
          <path d="M40 182 A60 16 0 0 0 160 182" fill="none" stroke="#fefaf0" strokeOpacity="0.35" />
        </>
      )
    case 'torus':
      return (
        <>
          <defs>
            <linearGradient id="lab-specimen-torus" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#fbf7ec" />
              <stop offset="0.5" stopColor="#7b766c" />
              <stop offset="1" stopColor="#1f1d1a" />
            </linearGradient>
          </defs>
          <ellipse cx="100" cy="150" rx="64" ry="30" fill="none" stroke="url(#lab-specimen-torus)" strokeWidth="30" />
          <ellipse cx="100" cy="150" rx="64" ry="30" fill="none" stroke="#fefaf0" strokeOpacity="0.4" strokeDasharray="2 5" />
        </>
      )
    case 'prism':
      return (
        <>
          <path d="M70 70 L130 54 L168 176 L108 192 Z" fill="#3a3834" />
          <path d="M70 70 L32 192 H108 Z" fill="#ed4b3e" />
          <path d="M70 70 L108 192 L168 176 L130 54 Z" fill="none" stroke="#fefaf0" strokeOpacity="0.35" />
          <path d="M70 70 L32 192 H108 Z" fill="none" stroke="#fefaf0" strokeOpacity="0.5" />
        </>
      )
    default:
      return (
        <>
          <defs>
            <radialGradient id="lab-specimen-sphere" cx="0.36" cy="0.3" r="0.75">
              <stop offset="0" stopColor="#fffdf6" />
              <stop offset="0.35" stopColor="#bdb6a8" />
              <stop offset="0.8" stopColor="#3a3834" />
              <stop offset="1" stopColor="#1b1a18" />
            </radialGradient>
          </defs>
          <circle cx="100" cy="128" r="68" fill="url(#lab-specimen-sphere)" />
        </>
      )
  }
}

function LabSpecimen({ kind }: { kind: SpecimenKind }) {
  return (
    <svg className="lab-case__specimen" viewBox="0 0 200 210" aria-hidden="true" focusable="false">
      <Shape kind={kind} />
    </svg>
  )
}

export default LabSpecimen
