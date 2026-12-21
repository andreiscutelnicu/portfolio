import type { ReactNode } from 'react'

type RedlineButtonProps = { children: ReactNode } & (
  | { href: string; type?: never }
  | { href?: never; type: 'button' | 'submit' }
)

function RedlineButton({ children, href, type }: RedlineButtonProps) {
  const content = (
    <>
      <span>{children}</span>
      <span className="redline-button__arrow" aria-hidden="true">→</span>
    </>
  )

  return href === undefined ? (
    <button className="redline-button" type={type}>
      {content}
    </button>
  ) : (
    <a className="redline-button" href={href}>
      {content}
    </a>
  )
}

export default RedlineButton
