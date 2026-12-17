import type { ReactNode } from 'react'
import './LabStudy.css'

type StudyProps = {
  id: string
  eyebrow: string
  title: string
  note: string
  children: ReactNode
}

function LabStudy({ id, eyebrow, title, note, children }: StudyProps) {
  return (
    <article className="lab-study" aria-labelledby={`${id}-title`}>
      <header className="lab-study__head">
        <p className="lab-study__tech">{eyebrow}</p>
        <h3 id={`${id}-title`}>{title}</h3>
        <p className="lab-study__note">{note}</p>
      </header>
      <div className={`lab-study__stage lab-study__stage--${id}`}>{children}</div>
    </article>
  )
}

export default LabStudy
