import { profile, skills } from '../content.ts'
import RippleText from '../RippleText.tsx'
import SectionHeading from './SectionHeading.tsx'
import { revealAt } from './layout.ts'

export default function AboutSection() {
  return (
    <section id="about" aria-labelledby="about-title">
      <SectionHeading index="02" id="about-title">
        About
      </SectionHeading>
      <div className="about">
        <div>
          {profile.about.map((paragraph, index) => (
            <p key={paragraph} data-reveal="rise" style={revealAt(index)}>
              {paragraph}
            </p>
          ))}
        </div>
        <div className="about-side" data-reveal="rise" style={revealAt(1)}>
          <ul className="skills" aria-label="Skills">
            {skills.map((skill) => (
              <li key={skill}>
                <RippleText text={skill} />
              </li>
            ))}
          </ul>
          <dl className="stats">
            {profile.stats.map((stat) => (
              <div key={stat.label}>
                <dt>
                  <RippleText text={stat.label} />
                </dt>
                <dd>
                  <RippleText text={stat.value} />
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
