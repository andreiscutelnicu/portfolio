/** A short hover/focus burst that RGB-splits the text into a glitch, on top
 * of whatever text is really there. Purely decorative: the pseudo-elements
 * that render the split copies read from data-text and are never exposed
 * to assistive tech, so the real, visible text carries accessibility as
 * normal. Always renders with the `glitch-hover` class, so it's easy to
 * find and remove: swap a usage back for plain text to drop it from a
 * given spot, no other file needs to change. */
function GlitchHover({ text }: { text: string }) {
  return (
    <span className="glitch-hover" data-text={text}>
      {text}
    </span>
  )
}

export default GlitchHover
