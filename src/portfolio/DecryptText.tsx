import GlitchCharacters from '../GlitchCharacters.tsx'

export default function DecryptText({ text, delay }: { text: string; delay?: number }) {
  return (
    <span className="decrypt">
      <span className="decrypt__layout" aria-hidden="true">
        {text}
      </span>
      <GlitchCharacters className="decrypt__glyphs" text={text} delay={delay} />
    </span>
  )
}
