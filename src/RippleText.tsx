import { useTextRipple } from './useTextRipple.ts'

function RippleText({ text }: { text: string }) {
  const { onPointerEnter, onPointerMove, onPointerLeave } = useTextRipple(text)

  return (
    <span
      className="ripple-able"
      onPointerEnter={onPointerEnter}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
    >
      {text}
    </span>
  )
}

export default RippleText
