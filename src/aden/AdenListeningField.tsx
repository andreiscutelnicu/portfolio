import { useEffect, useRef, useState } from 'react'
import { listeningSites } from './adenData.ts'

export default function AdenListeningField({ prefersReducedMotion }: { prefersReducedMotion: boolean }) {
  const [selectedListeningSite, setSelectedListeningSite] = useState(0)
  const [listeningReadoutSite, setListeningReadoutSite] = useState(0)
  const [isListeningReadoutVisible, setIsListeningReadoutVisible] = useState(true)
  const listeningReadoutTimer = useRef<number | null>(null)

  useEffect(() => {
    return () => {
      if (listeningReadoutTimer.current !== null) {
        window.clearTimeout(listeningReadoutTimer.current)
      }
    }
  }, [])

  function selectListeningSite(index: number) {
    if (index === selectedListeningSite) return

    setSelectedListeningSite(index)

    if (prefersReducedMotion) {
      setListeningReadoutSite(index)
      setIsListeningReadoutVisible(true)
      return
    }

    setIsListeningReadoutVisible(false)
    if (listeningReadoutTimer.current !== null) {
      window.clearTimeout(listeningReadoutTimer.current)
    }

    listeningReadoutTimer.current = window.setTimeout(() => {
      setListeningReadoutSite(index)
      setIsListeningReadoutVisible(true)
      listeningReadoutTimer.current = null
    }, 300)
  }

  return (
    <section
      className="aden-listening-field"
      id="listening-field"
      aria-labelledby="aden-listening-field-title"
    >
      <div className="aden-listening-field__header" data-reveal="mist">
        <p className="aden-eyebrow">05 / The listening field</p>
        <h2 id="aden-listening-field-title">
          Stones that still
          <br />
          <em>answer back.</em>
        </h2>
        <p>
          The surveyors marked four places where the country speaks in
          frequencies too low for a clean recording.
        </p>
      </div>

      <div className="aden-listening-field__body">
        <div className="aden-listening-field__map" data-reveal="mist">
          <svg
            className="aden-listening-field__terrain"
            viewBox="0 0 720 480"
            aria-hidden="true"
          >
            <path d="M-30 118C70 42 122 95 194 74s102-74 174-32 84 54 164 22 127 14 218-38" />
            <path d="M-28 214c104-83 160 1 232-38 74-40 119-43 189 8 68 50 126 36 201-5 55-30 97-25 150-3" />
            <path d="M-20 354c91-52 151-48 218-14 80 40 122 11 193-37 74-49 140-53 218-9 49 28 80 23 137 2" />
            <path d="M118-18c46 84 34 134 77 191 49 64 43 113-7 183-36 50-38 82-14 144" />
            <path d="M454-18c-24 64-12 119 35 169 53 57 53 120 4 175-40 45-53 90-34 160" />
            <path className="aden-listening-field__river" d="M-12 410c86-68 146-89 216-77 82 14 94-31 133-103 40-74 94-83 153-55 71 33 115 24 245-89" />
            <path className="aden-listening-field__route" d="M70 432c90-28 120-89 180-101 70-15 115 22 169-45 44-54 101-64 203-47" />
            <circle cx="356" cy="240" r="92" />
            <circle cx="356" cy="240" r="148" />
            <circle cx="356" cy="240" r="204" />
          </svg>

          <span className="aden-listening-field__map-label aden-listening-field__map-label--north">
            NORTH IS A RUMOUR
          </span>
          <span className="aden-listening-field__map-label aden-listening-field__map-label--south">
            THE GREY MARCHES / SURVEY 07
          </span>

          {listeningSites.map((site, index) => (
            <button
              type="button"
              className={`aden-listening-field__marker${
                index === selectedListeningSite ? ' is-active' : ''
              }`}
              style={site.position}
              aria-label={`${String(index + 1).padStart(2, '0')}: ${site.label} field note`}
              aria-pressed={index === selectedListeningSite}
              key={site.id}
              onClick={() => selectListeningSite(index)}
            >
              <span>{String(index + 1).padStart(2, '0')}</span>
            </button>
          ))}
        </div>

        <article
          className={`aden-listening-field__readout${
            isListeningReadoutVisible ? '' : ' is-changing'
          }`}
          aria-live="polite"
        >
          <div className="aden-listening-field__readout-meta">
            <span>FIELD NOTE {String(listeningReadoutSite + 1).padStart(2, '0')}</span>
            <span>LIVE / {listeningSites[listeningReadoutSite].strength}</span>
          </div>
          <p className="aden-listening-field__signal">
            {listeningSites[listeningReadoutSite].signal}
          </p>
          <h3>{listeningSites[listeningReadoutSite].label}</h3>
          <p>{listeningSites[listeningReadoutSite].detail}</p>
          <div className="aden-listening-field__coordinates">
            <span>RECORDED POSITION</span>
            <strong>{listeningSites[listeningReadoutSite].coordinates}</strong>
          </div>
          <div className="aden-listening-field__meter" aria-hidden="true">
            <span style={{ width: listeningSites[listeningReadoutSite].strength }} />
          </div>
        </article>
      </div>
    </section>
  )
}
