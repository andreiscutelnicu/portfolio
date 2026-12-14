import { profile, projects } from '../content.ts'
import RippleText from '../RippleText.tsx'
import DecryptText from './DecryptText.tsx'

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-tags">
        <span className="chip">
          <RippleText text={profile.role} />
        </span>
        <span className="status">
          <span className="status-dot" aria-hidden="true" />
          <RippleText text="Open to work" />
        </span>
      </div>
      <h1 className="hero-title">
        <DecryptText text={profile.tagline} />
      </h1>
      <p className="hero-lede">{profile.lede}</p>
      <div className="hero-actions">
        <a className="button" href="#contact">
          <RippleText text="Say hello" />
        </a>
        <a className="link-arrow" href="#work" aria-label="View work">
          <RippleText text="View work" /> <span aria-hidden="true">↓</span>
        </a>
      </div>
      <ul className="hero-work" aria-label="Selected projects">
        {projects.map((project, index) => (
          <li key={project.title}>
            <a className="hero-work__tile" href={project.href}>
              <span className="hero-work__media">
                <img
                  src={project.image.src}
                  srcSet={project.image.srcSet}
                  sizes="(min-width: 1216px) 362px, (min-width: 560px) 30vw, 72vw"
                  alt=""
                  width={1280}
                  height={800}
                  decoding="async"
                />
              </span>
              <span className="hero-work__index" aria-hidden="true">
                {String(index + 1).padStart(2, '0')}
              </span>
              <span className="hero-work__name">
                <RippleText text={project.title} />
              </span>
              <span className="hero-work__arrow" aria-hidden="true">→</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}
