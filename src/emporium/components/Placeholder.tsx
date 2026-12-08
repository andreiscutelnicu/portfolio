import { useId } from 'react'

interface PlaceholderProps {
  title: string
  note: string
}

function Placeholder({ title, note }: PlaceholderProps) {
  const id = useId()

  return (
    <section className="emporium-placeholder" aria-labelledby={id}>
      <p className="emporium-label">Coming in a later step</p>
      <h2 className="emporium-placeholder__title" id={id}>
        {title}
      </h2>
      <p className="emporium-placeholder__note">{note}</p>
    </section>
  )
}

export default Placeholder
