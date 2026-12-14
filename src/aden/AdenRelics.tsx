import type { PointerEvent } from 'react'
import { revealDelay } from '../useScrollReveal.ts'
import { sites } from './adenData.ts'

function moveCard(event: PointerEvent<HTMLElement>) {
  if (event.pointerType !== 'mouse') return

  const card = event.currentTarget
  const bounds = card.getBoundingClientRect()
  if (!bounds.width || !bounds.height) return

  const x = Math.max(
    -1,
    Math.min(1, ((event.clientX - bounds.left) / bounds.width - 0.5) * 2),
  )
  const y = Math.max(
    -1,
    Math.min(1, ((event.clientY - bounds.top) / bounds.height - 0.5) * 2),
  )

  card.style.setProperty('--aden-image-x', `${x * 8}px`)
  card.style.setProperty('--aden-image-y', `${y * 8}px`)
  card.style.setProperty('--aden-copy-x', `${x * 5}px`)
  card.style.setProperty('--aden-copy-y', `${y * 5}px`)
}

function resetCard(event: PointerEvent<HTMLElement>) {
  const card = event.currentTarget
  card.style.setProperty('--aden-image-x', '0px')
  card.style.setProperty('--aden-image-y', '0px')
  card.style.setProperty('--aden-copy-x', '0px')
  card.style.setProperty('--aden-copy-y', '0px')
}

export default function AdenRelics() {
  return (
    <section className="aden-relics" id="relics" aria-labelledby="aden-relics-title">
      <div className="aden-section-heading">
        <div data-reveal="mist">
          <p className="aden-eyebrow">02 / Places that remain</p>
          <h2 id="aden-relics-title">Relics of the <em>unremembered.</em></h2>
        </div>
        <p data-reveal="mist" style={revealDelay(0.2)}>
          Three traces from a country that no longer appears on any
          living map.
        </p>
      </div>

      <div className="aden-sites">
        {sites.map((site, index) => (
          <a
            className={`aden-site ${site.className}`}
            data-reveal="plate"
            style={revealDelay(index * 0.18)}
            href="#dispatch"
            key={site.number}
            onPointerMove={moveCard}
            onPointerLeave={resetCard}
          >
            <div className="aden-site__image">
              <img
                src={site.image.src}
                srcSet={site.image.srcSet}
                sizes={site.sizes}
                alt=""
                width={1344}
                height={768}
                loading="lazy"
                decoding="async"
              />
              <span className="aden-site__veil" aria-hidden="true" />
              <span className="aden-site__number">{site.number} / 03</span>
              <span className="aden-site__mark" aria-hidden="true">✳</span>
              <div className="aden-site__copy">
                <p>{site.kind}</p>
                <h3>{site.name}</h3>
                <span className="aden-site__discover">
                  Open field note <span aria-hidden="true">↗</span>
                </span>
              </div>
            </div>
          </a>
        ))}
      </div>
    </section>
  )
}
