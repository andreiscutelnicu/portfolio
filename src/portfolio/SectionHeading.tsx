import DecryptText from './DecryptText.tsx'

export default function SectionHeading({
  index,
  id,
  children,
}: {
  index: string
  id: string
  children: string
}) {
  return (
    <div className="section-head" data-reveal="head">
      <span className="section-index" aria-hidden="true">
        {index}
      </span>
      <h2 id={id}>
        <DecryptText text={children} />
      </h2>
    </div>
  )
}
