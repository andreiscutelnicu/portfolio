import { useEffect, useRef } from 'react'
import type { ClientGroup } from '../content.ts'
import RippleText from '../RippleText.tsx'
import DecryptText from './DecryptText.tsx'
import { revealAt } from './layout.ts'

export default function ClientPanel({
  group,
  onClose,
}: {
  group: ClientGroup
  onClose: () => void
}) {
  const panelRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches
    panelRef.current?.scrollIntoView({
      block: 'nearest',
      behavior: reducedMotion ? 'auto' : 'smooth',
    })
  }, [group.id])

  return (
    <section
      className="client-panel"
      id={`client-${group.id}`}
      aria-labelledby={`client-panel-title-${group.id}`}
      ref={panelRef}
    >
      <header className="client-panel__head">
        <h4 className="client-panel__title" id={`client-panel-title-${group.id}`}>
          <DecryptText text={[group.title, ...group.meta].join(' · ')} />
        </h4>
        <button type="button" className="client-panel__close" onClick={onClose}>
          <RippleText text="Close" />
          <span aria-hidden="true">×</span>
        </button>
      </header>
      <ul
        className="client-panel__sites"
        data-count={group.sites.length}
      >
        {group.sites.map((site, index) => (
          <li
            className="client-site"
            key={site.href}
            style={revealAt(index)}
            onClick={(event) => {
              const target = event.target as HTMLElement
              if (target.closest('a')) return
              target.closest('.client-site')?.querySelector<HTMLAnchorElement>('.client-site__link')?.click()
            }}
          >
            <div className="client-site__media">
              <img
                src={site.image.src}
                srcSet={site.image.srcSet}
                sizes="(min-width: 1216px) 560px, (min-width: 760px) 46vw, 90vw"
                alt={`${site.title} home page`}
                width={1280}
                height={800}
                decoding="async"
              />
            </div>
            <div className="client-site__body">
              <span className="client-site__index" aria-hidden="true">
                {String(index + 1).padStart(2, '0')}
              </span>
              <h5>
                <DecryptText text={site.title} />
              </h5>
              <p>{site.description}</p>
              <ul className="tags" aria-label="Technologies">
                {site.tags.map((tag) => (
                  <li key={tag}>
                    <RippleText text={tag} />
                  </li>
                ))}
              </ul>
              <a
                className="client-site__link"
                href={site.href}
                target="_blank"
                rel="noreferrer"
              >
                <RippleText text="Visit site" />
                <span className="sr-only">: {site.title}</span>
                <span className="client-site__arrow" aria-hidden="true">↗</span>
              </a>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
