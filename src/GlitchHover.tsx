import { useTextRipple } from './useTextRipple.ts'

/** A short hover/focus burst that RGB-splits the text into a glitch, on top
 * of whatever text is really there. Purely decorative: the pseudo-elements
 * that render the split copies read from data-text and are never exposed to
 * assistive tech. Parent interactive elements provide accessible names.
 * Always renders with the `glitch-hover` class, so it's easy to find and
 * remove: swap a usage back for plain text to drop it from a given spot,
 * no other file needs to change. */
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
