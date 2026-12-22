import { useState, type CSSProperties } from 'react'
import { useInView } from '../useInView.ts'
import DecodeText from './DecodeText.tsx'

const SUBSYSTEMS = [
  {
    id: '01',
    name: 'Optical core',
    fit: 'cover',
    image: '/redline/anatomy-optics.webp',
    alt: 'Close-up of the R-01 optical core: a deep, multi-element lens ringed in red.',
    dimension: 'Ø 84.00 MM',
    description:
      'A twelve-element adaptive lens that refocuses 960 times a second, resolving detail well beyond the visible spectrum.',
    specs: [
      ['APERTURE', 'ƒ/0.9'],
      ['RANGE', '1.2 KM'],
      ['REFRESH', '960 HZ'],
    ],
  },
  {
    id: '02',
    name: 'Gravitic drive',
    fit: 'contain',
    image: '/redline/anatomy-drive.webp',
    alt: 'The R-01 gravitic drive: a long, black machined cylinder with exposed gearing at each end.',
    dimension: 'L 312.00 MM',
    description:
      'A sealed inertial drive that holds R-01 perfectly still against wind, vibration and its own momentum.',
    specs: [
      ['THRUST', '41 N'],
      ['DRIFT', '< 0.2 MM'],
      ['SERVICE', '9,000 H'],
    ],
  },
  {
    id: '03',
    name: 'Sensor pod',
    fit: 'contain',
    image: '/redline/anatomy-sensor.webp',
    alt: 'The R-01 sensor pod: a matte black armoured shell with a side-mounted acoustic array.',
    dimension: 'Ø 146.00 MM',
    description:
      'Acoustic, thermal and chemical sensing in a single armoured shell. It listens long before it looks.',
    specs: [
      ['CHANNELS', '64'],
      ['THERMAL', '0.01 K'],
      ['MASS', '1.8 KG'],
    ],
  },
  {
    id: '04',
    name: 'Lidar array',
    fit: 'cover',
    image: '/redline/anatomy-lidar.webp',
    alt: 'The R-01 lidar array: twin recessed emitters above a small diagnostic display.',
    dimension: 'W 228.00 MM',
    description:
      'Twin emitters turn every surface within reach into a live point cloud, accurate to the centimetre.',
    specs: [
      ['POINTS', '2.4 M/S'],
      ['ACCURACY', '±4 MM'],
      ['FIELD', '360°'],
    ],
  },
] as const

function RedlineAnatomy() {
  const { ref, inView } = useInView<HTMLElement>(0.2)
  const [active, setActive] = useState(0)
  const [previous, setPrevious] = useState<number | null>(null)
  const subsystem = SUBSYSTEMS[active]

  function select(index: number) {
    if (index === active) return
    setPrevious(active)
    setActive(index)
  }

  return (
    <section
      className={`redline-anatomy${inView ? ' is-visible' : ''}`}
      id="anatomy"
      aria-labelledby="redline-anatomy-title"
      ref={ref}
    >
      <header className="redline-anatomy__header">
        <p className="redline-eyebrow">
          <span>02</span> ANATOMY
        </p>
        <h2 className="redline-anatomy__title" id="redline-anatomy-title">
          <span className="redline-reveal-line"><span>Four systems.</span></span>
          <span className="redline-reveal-line"><span>One instinct.</span></span>
        </h2>
        <p className="redline-anatomy__intro">
          R-01 is assembled from four independently sealed subsystems, machined
          to a tolerance of two microns and calibrated by hand. Nothing on it is
          decorative.
        </p>
      </header>

      <div className="redline-anatomy__explorer">
        <figure className="redline-plate" aria-live="polite">
          <span className="redline-plate__measure redline-plate__measure--x" aria-hidden="true">
            <DecodeText key={subsystem.id} text={subsystem.dimension} duration={500} />
          </span>
          <span className="redline-plate__measure redline-plate__measure--y" aria-hidden="true">
            <span>SCALE 1:2</span>
          </span>

          <div className="redline-plate__images">
            {SUBSYSTEMS.map(({ id, image, alt, fit }, index) => (
              <img
                key={id}
                className={
                  index === active ? 'is-active' : index === previous ? 'is-previous' : undefined
                }
                data-fit={fit}
                src={image}
                alt={index === active ? alt : ''}
                width="1100"
                height="1100"
                loading="lazy"
                decoding="async"
              />
            ))}
            {previous !== null && (
              <span className="redline-plate__wipe" key={active} aria-hidden="true" />
            )}
            <span className="redline-plate__crosshair" aria-hidden="true" />
          </div>

          <figcaption className="redline-plate__caption">
            <span>FIG. {subsystem.id}</span>
            <span>{subsystem.name.toUpperCase()}</span>
            <span className="redline-plate__count" aria-hidden="true">
              {subsystem.id} / {String(SUBSYSTEMS.length).padStart(2, '0')}
            </span>
          </figcaption>
        </figure>

        <ol className="redline-subsystems">
          {SUBSYSTEMS.map(({ id, name, description, specs }, index) => {
            const isActive = index === active
            return (
              <li
                key={id}
                className={`redline-subsystem${isActive ? ' is-active' : ''}`}
                style={{ '--index': index } as CSSProperties}
              >
                <button
                  type="button"
                  className="redline-subsystem__trigger"
                  aria-expanded={isActive}
                  aria-controls={`redline-subsystem-${id}`}
                  onClick={() => select(index)}
                >
                  <span className="redline-subsystem__id">{id}</span>
                  <span className="redline-subsystem__name">{name}</span>
                  <span className="redline-subsystem__arrow" aria-hidden="true">→</span>
                </button>

                <div className="redline-subsystem__panel" id={`redline-subsystem-${id}`}>
                  <div>
                    <p>{description}</p>
                    <dl className="redline-subsystem__specs">
                      {specs.map(([label, value]) => (
                        <div key={label}>
                          <dt>{label}</dt>
                          <dd>
                            {isActive ? <DecodeText text={value} duration={450} /> : value}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                </div>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}

export default RedlineAnatomy
