import type { ClientGroup } from '../content.ts'
import RippleText from '../RippleText.tsx'
import DecryptText from './DecryptText.tsx'
import { cardSizes, siteCount } from './layout.ts'

export default function ClientGroupCard({
  group,
  index,
  open,
  onToggle,
}: {
  group: ClientGroup
  index: number
  open: boolean
  onToggle: () => void
}) {
  return (
    <div
      className={`project project--group${open ? ' is-open' : ''}`}
      onClick={(event) => {
        if (!(event.target as HTMLElement).closest('.project-toggle')) onToggle()
      }}
    >
      <div className="project-media">
        <img
          className="project-image"
          src={group.image.src}
          srcSet={group.image.srcSet}
          sizes={cardSizes}
          alt=""
          width={1280}
          height={800}
          loading="lazy"
          decoding="async"
        />
      </div>
      <div className="project-body">
        <h4>
          <button
            type="button"
            className="project-toggle"
            id={`client-toggle-${group.id}`}
            aria-expanded={open}
            aria-controls={`client-${group.id}`}
            onClick={onToggle}
          >
            <DecryptText text={group.title} delay={(index % 3) * 300} />
            <span className="sr-only">, view {siteCount(group)}</span>
          </button>
        </h4>
        <p>{group.description}</p>
        <ul className="tags" aria-label="Technologies">
          {group.tags.map((tag) => (
            <li key={tag}>
              <RippleText text={tag} />
            </li>
          ))}
        </ul>
        <span className="project-cta" aria-hidden="true">
          <RippleText text={open ? 'Close' : `View ${siteCount(group)}`} />
          <span className="project-cta__arrow">↓</span>
        </span>
      </div>
    </div>
  )
}
