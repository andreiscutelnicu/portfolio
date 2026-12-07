import { useTextRipple } from './useTextRipple.ts'

function GlitchHover({ text }: { text: string }) {
  const { onPointerEnter, onPointerMove, onPointerLeave } = useTextRipple(text)

  return (
    <span
      className="glitch-hover ripple-able"
      data-text={text}
      aria-hidden="true"
      onPointerEnter={onPointerEnter}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
    >
      {text}
    </span>
  )
}

export default GlitchHover
