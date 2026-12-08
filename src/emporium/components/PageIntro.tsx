import type { ReactNode } from 'react'

interface PageIntroProps {
  eyebrow: string
  title: string
  children?: ReactNode
}

function PageIntro({ eyebrow, title, children }: PageIntroProps) {
  return (
    <header className="emporium-intro">
      <p className="emporium-label">{eyebrow}</p>
      <h1 className="emporium-intro__title">{title}</h1>
      {children && <div className="emporium-intro__lede">{children}</div>}
    </header>
  )
}

export default PageIntro
