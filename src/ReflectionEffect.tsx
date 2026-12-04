import type { ReactNode } from 'react'
import './ReflectionEffect.css'

type ReflectionEffectProps = {
  children: ReactNode
  className?: string
}

function ReflectionEffect({ children, className }: ReflectionEffectProps) {
  return (
    <div
      className={`reflection-effect${className ? ` ${className}` : ''}`}
    >
      <div className="reflection-effect__source">{children}</div>
      <div
        className="reflection-effect__mirror"
        aria-hidden="true"
        inert
      >
        <div className="reflection-effect__mirror-content">{children}</div>
      </div>
    </div>
  )
}

export default ReflectionEffect
