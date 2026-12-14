import { lab } from '../content.ts'
import RippleText from '../RippleText.tsx'
import DecryptText from './DecryptText.tsx'

export default function LabStrip() {
  return (
    <a className="lab-strip" href={lab.href} data-reveal="rise">
      <span className="lab-strip__index" aria-hidden="true">
        04
      </span>
      <span className="lab-strip__body">
        <span className="lab-strip__title">
          <DecryptText text={lab.title} />
        </span>
        <span className="lab-strip__text">{lab.description}</span>
      </span>
      <span className="lab-strip__ticker" aria-hidden="true">
        <span className="lab-strip__track">
          {[0, 1].map((copy) => (
            <span className="lab-strip__list" key={copy}>
              {lab.experiments.map((name) => (
                <span key={name}>{name}</span>
              ))}
            </span>
          ))}
        </span>
      </span>
      <span className="lab-strip__cta">
        <RippleText text="Enter the lab" />
        <span className="lab-strip__arrow" aria-hidden="true">→</span>
      </span>
    </a>
  )
}
