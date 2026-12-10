import { useId } from 'react'
import { bevelFaces, leafRays, panels } from './doorLeafArt.ts'

const studs = [38, 56, 74, 92, 110]

const outline = 'M0 510V150A150 150 0 0 1 150 0V510Z'
const archPanel = 'M28 168V150A122 122 0 0 1 122 31.26V168Z'
const fanPanel = 'M39 157V150A111 111 0 0 1 111 46.08V157Z'

function DoorLeaf({ side }: { side: 'left' | 'right' }) {
  const id = useId()
  const ivory = `${id}-ivory`
  const gilt = `${id}-gilt`
  const shade = `${id}-shade`
  const floor = `${id}-floor`
  const archBevel = `${id}-arch-bevel`
  const fan = `${id}-fan`

  return (
    <div className={`home-leaf home-leaf--${side}`}>
      <svg className="home-leaf__back" viewBox="0 0 150 510" preserveAspectRatio="none" aria-hidden="true" focusable="false">
        <path d={outline} stroke="#c5a04a" strokeWidth="1" vectorEffect="non-scaling-stroke" />
      </svg>
      <svg className="home-leaf__art" viewBox="0 0 150 510" preserveAspectRatio="none" aria-hidden="true" focusable="false">
        <defs>
          <linearGradient id={ivory} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#f6f4ef" />
            <stop offset="0.8" stopColor="#efece5" />
            <stop offset="1" stopColor="#ddd8ce" />
          </linearGradient>
          <linearGradient id={gilt} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#8c6a1f" />
            <stop offset="0.35" stopColor="#c5a04a" />
            <stop offset="0.5" stopColor="#ebd89b" />
            <stop offset="0.7" stopColor="#c5a04a" />
            <stop offset="1" stopColor="#9a7426" />
          </linearGradient>
          <linearGradient id={shade} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#29252d" stopOpacity="0" />
            <stop offset="1" stopColor="#29252d" stopOpacity="0.32" />
          </linearGradient>
          <linearGradient id={floor} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#29252d" stopOpacity="0.07" />
            <stop offset="0.18" stopColor="#29252d" stopOpacity="0" />
            <stop offset="0.82" stopColor="#29252d" stopOpacity="0" />
            <stop offset="1" stopColor="#29252d" stopOpacity="0.12" />
          </linearGradient>
          <linearGradient id={archBevel} x1="0" y1="0" x2="0.4" y2="1">
            <stop offset="0" stopColor="#ffffff" stopOpacity="0.95" />
            <stop offset="0.75" stopColor="#ffffff" stopOpacity="0.2" />
            <stop offset="1" stopColor="#29252d" stopOpacity="0.16" />
          </linearGradient>
          <clipPath id={fan}>
            <path d={fanPanel} />
          </clipPath>
        </defs>
        <path d={outline} fill={`url(#${ivory})`} />

        <path d={`${archPanel}${fanPanel}`} fill={`url(#${archBevel})`} fillRule="evenodd" />
        <path d={fanPanel} fill="#f9f8f5" />
        {panels.map((panel) => {
          const face = bevelFaces(panel)
          return (
            <g key={panel.y}>
              <path d={face.top} fill="#ffffff" fillOpacity="0.95" />
              <path d={face.left} fill="#ffffff" fillOpacity="0.55" />
              <path d={face.bottom} fill="#29252d" fillOpacity="0.16" />
              <path d={face.right} fill="#29252d" fillOpacity="0.09" />
              <rect x={face.field.x} y={face.field.y} width={face.field.w} height={face.field.h} fill="#f9f8f5" />
            </g>
          )
        })}
        <rect x="143" y="0" width="7" height="510" fill="#e7e3db" />

        <g fill="none" stroke={`url(#${gilt})`}>
          <path d="M9 501V150A141 141 0 0 1 141 9.29V501Z" strokeWidth="2.4" />
          <path d="M15 495V150A135 135 0 0 1 135 15.84V495Z" strokeWidth="0.6" />
          <path d={archPanel} strokeWidth="1.8" />
          <path d={fanPanel} strokeWidth="0.6" />
          <path d={leafRays} strokeWidth="0.6" clipPath={`url(#${fan})`} />
          {panels.map((panel) => {
            const { field } = bevelFaces(panel)
            return (
              <g key={panel.y}>
                <rect x={panel.x} y={panel.y} width={panel.w} height={panel.h} strokeWidth="1.8" />
                <rect x={field.x} y={field.y} width={field.w} height={field.h} strokeWidth="0.6" />
              </g>
            )
          })}
          <path d="M75 236L91 282L75 328L59 282Z" strokeWidth="1.2" />
          <path d="M75 254L83 282L75 310L67 282Z" strokeWidth="0.6" />
          <path d="M143 0V510" strokeWidth="0.8" />
          <circle cx="131" cy="389" r="10" strokeWidth="2.8" />
        </g>
        <g fill={`url(#${gilt})`}>
          {studs.map((x) => (
            <circle key={`t${x}`} cx={x} cy="192" r="2.2" />
          ))}
          {studs.map((x) => (
            <circle key={`b${x}`} cx={x} cy="476" r="2.2" />
          ))}
          <circle cx="131" cy="377" r="5.5" />
        </g>
        <circle cx="131" cy="377" r="1.6" fill="#6f5418" />

        <path d={outline} fill={`url(#${floor})`} />
        <path className="home-leaf__shade" d={outline} fill={`url(#${shade})`} />
      </svg>
      <span className="home-leaf__edge" aria-hidden="true" />
    </div>
  )
}

export default DoorLeaf
