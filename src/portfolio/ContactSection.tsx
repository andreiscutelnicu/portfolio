import { profile } from '../content.ts'
import RippleText from '../RippleText.tsx'
import SectionHeading from './SectionHeading.tsx'
import { revealAt } from './layout.ts'

export default function ContactSection() {
  return (
    <section id="contact" aria-labelledby="contact-title">
      <SectionHeading index="03" id="contact-title">
        Contact
      </SectionHeading>
      <p className="contact-lead" data-reveal="rise">
        <RippleText text="Have something in mind?" />
      </p>
      <p data-reveal="rise" style={revealAt(1)}>
        <a className="contact-email" href={`mailto:${profile.email}`}>
          {profile.email}
        </a>
      </p>
      <ul className="links" data-reveal="rise" style={revealAt(2)}>
        {profile.links.map((link) => (
          <li key={link.href}>
            <a
              href={link.href}
              rel="noreferrer"
              target="_blank"
              aria-label={link.label}
            >
              <RippleText text={link.label} />
            </a>
          </li>
        ))}
        <li>
          <a
            href={profile.cv}
            download
            aria-label="Download CV"
          >
            <RippleText text="Download CV" />
          </a>
        </li>
      </ul>
    </section>
  )
}
