import { useEffect, useId, useRef, useState } from 'react'
import { Link } from 'react-router'
import { paths } from '../../app/paths.ts'
import { revealDelay } from '../../lib/motion.ts'
import { chapelRays, domeCoffers, planColumns, planRooms, roomCount } from './floorPlan.ts'

type PlanRoom = (typeof planRooms)[number]

function RoomCopy({ room, sizer = false }: { room: PlanRoom; sizer?: boolean }) {
  return (
    <div className={`home-plan__card-body${sizer ? ' home-plan__card-body--sizer' : ''}`}>
      <p className="emporium-label">
        Room {room.numeral} of {roomCount} · {room.wing}
      </p>
      <h3 className="home-plan__room-name">{room.name}</h3>
      <p className="home-plan__room-text">{room.text}</p>
      {room.collection && sizer ? <span className="home-plan__card-link">Enter the {room.shortName}</span> : null}
      {room.collection && !sizer ? (
        <Link className="home-plan__card-link" to={paths.collection(room.collection)}>
          Enter the {room.shortName}
        </Link>
      ) : null}
    </div>
  )
}

const smallestSource = (srcSet: string) => srcSet.split(',')[0].trim().split(' ')[0]

function FloorPlan() {
  const id = useId()
  const drawingRef = useRef<HTMLDivElement>(null)
  const [near, setNear] = useState(false)
  const [selected, setSelectedId] = useState('hall')
  const [shown, setShown] = useState('hall')
  const [visited, setVisited] = useState<string[]>(['hall'])
  const [loaded, setLoaded] = useState<string[]>([])
  const room = planRooms.find((entry) => entry.id === selected) ?? planRooms[0]
  const views = planRooms.filter((entry) => visited.includes(entry.id))
  const clip = (roomId: string) => `${id}-clip-${roomId}`

  const setSelected = (roomId: string) => {
    setSelectedId(roomId)
    setVisited((current) => (current.includes(roomId) ? current : [...current, roomId]))
    if (loaded.includes(roomId)) setShown(roomId)
  }

  useEffect(() => {
    const drawing = drawingRef.current
    if (!drawing) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        setNear(true)
        observer.disconnect()
      },
      { rootMargin: '100% 0px' },
    )
    observer.observe(drawing)
    return () => observer.disconnect()
  }, [])

  const markLoaded = (roomId: string) => {
    setLoaded((current) => (current.includes(roomId) ? current : [...current, roomId]))
    if (roomId === selected) setShown(roomId)
  }

  return (
    <section className="home-plan" aria-labelledby="home-plan-title">
      <div className="emporium-container home-plan__inner">
        <header className="home-plan__head">
          <p className="emporium-label" data-reveal="rise">
            Plan of the house
          </p>
          <h2 className="home-plan__title" id="home-plan-title" data-reveal="rise" style={revealDelay(0.1)}>
            Seven rooms, and a register that remembers every one.
          </h2>
        </header>

        <div className="home-plan__sheet" ref={drawingRef}>
          <div className="home-plan__drawing" data-reveal="clip">
            <p className="home-plan__sheet-mark" aria-hidden="true">
              <span>Ground floor</span>
              <span>Sheet I</span>
            </p>
            <svg viewBox="0 -40 800 660" className="home-plan__svg" aria-hidden="true" focusable="false">
              <defs>
                {planRooms.map((entry) => (
                  <clipPath key={entry.id} id={clip(entry.id)}>
                    <path d={entry.d} />
                  </clipPath>
                ))}
                <pattern id={`${id}-lozenge`} width="20" height="20" patternUnits="userSpaceOnUse">
                  <path className="home-plan__floor-mark" d="M10 0L20 10L10 20L0 10Z" />
                </pattern>
                <pattern id={`${id}-grid`} width="14" height="14" patternUnits="userSpaceOnUse">
                  <path className="home-plan__floor-mark" d="M14 0V14H0" />
                </pattern>
                <pattern id={`${id}-hatch`} width="12" height="12" patternUnits="userSpaceOnUse">
                  <path className="home-plan__floor-mark" d="M0 12L12 0M0 0L12 12" />
                </pattern>
                <pattern id={`${id}-stripe`} width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                  <path className="home-plan__floor-mark" d="M0 0V10" />
                </pattern>
              </defs>

              <g className="home-plan__grid">
                {Array.from({ length: 17 }, (_, index) => (
                  <path key={`v${index}`} d={`M${index * 50} -50V620`} />
                ))}
                {Array.from({ length: 14 }, (_, index) => (
                  <path key={`h${index}`} d={`M0 ${index * 50 - 50}H800`} />
                ))}
              </g>

              <path className="home-plan__outer" d="M70 100H290V100A110 110 0 0 1 510 100H730V480H470V560H330V480H70Z" />

              {planRooms.map((entry) =>
                entry.floor === 'none' ? null : (
                  <path key={entry.id} d={entry.d} fill={`url(#${id}-${entry.floor})`} pointerEvents="none" />
                ),
              )}
              <path className="home-plan__floor-line" d={chapelRays} clipPath={`url(#${clip('chapel')})`} />
              <path className="home-plan__floor-line" d={domeCoffers} />

              {near && views.map((entry) => {
                const [x, y, width, height] = entry.box
                return (
                  <g
                    key={entry.id}
                    className="home-plan__view"
                    data-shown={entry.id === shown || undefined}
                    clipPath={`url(#${clip(entry.id)})`}
                  >
                    <image
                      href={smallestSource(entry.image.srcSet)}
                      x={x}
                      y={y}
                      width={width}
                      height={height}
                      preserveAspectRatio="xMidYMid slice"
                      onLoad={() => markLoaded(entry.id)}
                    />
                    <rect className="home-plan__view-veil" x={x} y={y} width={width} height={height} />
                  </g>
                )
              })}

              {planRooms.map((entry) => (
                <path
                  key={entry.id}
                  className="home-plan__room"
                  data-selected={entry.id === selected || undefined}
                  d={entry.d}
                  onPointerEnter={() => setSelected(entry.id)}
                  onClick={() => setSelected(entry.id)}
                />
              ))}
              <path className="home-plan__door" d="M380 550H420M300 350V380M500 350V380M380 470H420M380 250H420M190 250H220M600 250H630" />
              <rect className="home-plan__table" x="385" y="284" width="30" height="72" />
              {planColumns.map(([cx, cy]) => (
                <rect key={`${cx}-${cy}`} className="home-plan__column" x={cx - 4} y={cy - 4} width="8" height="8" />
              ))}

              {planRooms.map((entry) => (
                <g key={entry.id} className="home-plan__label" data-selected={entry.id === selected || undefined}>
                  <text className="home-plan__label-numeral" x={entry.label[0]} y={entry.label[1] - 20}>
                    {entry.numeral}
                  </text>
                  <text className="home-plan__label-name" x={entry.label[0]} y={entry.label[1]}>
                    {entry.shortName}
                  </text>
                </g>
              ))}

              <g className="home-plan__compass" transform="translate(110 545)">
                <circle r="22" />
                <path d="M0 -30L6 0L0 30L-6 0Z" />
                <text y="-38">N</text>
              </g>
              <g className="home-plan__scale" transform="translate(560 560)">
                <path d="M0 0H160M0 -5V5M80 -5V5M160 -5V5" />
                <text x="0" y="22">0</text>
                <text x="80" y="22">10</text>
                <text x="160" y="22">20 ells</text>
              </g>
            </svg>
          </div>

          <div className="home-plan__key">
            <ul className="home-plan__rooms" aria-label="Rooms">
              {planRooms.map((entry) => (
                <li key={entry.id}>
                  <button
                    type="button"
                    className="home-plan__room-button"
                    aria-pressed={entry.id === selected}
                    aria-controls="home-plan-detail"
                    onClick={() => setSelected(entry.id)}
                    onFocus={() => setSelected(entry.id)}
                  >
                    <span className="home-plan__room-numeral" aria-hidden="true">
                      {entry.numeral}
                    </span>
                    {entry.shortName}
                  </button>
                </li>
              ))}
            </ul>

            <article className="home-plan__card" id="home-plan-detail" aria-live="polite">
              <div className="home-plan__card-image">
                {views.map((entry) => (
                  <img
                    key={entry.id}
                    data-shown={entry.id === shown || undefined}
                    src={entry.image.src}
                    srcSet={entry.image.srcSet}
                    sizes="(min-width: 56.25em) 32vw, 90vw"
                    width={entry.image.width}
                    height={entry.image.height}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    onLoad={() => markLoaded(entry.id)}
                    style={{ objectPosition: entry.focus }}
                  />
                ))}
              </div>
              <div className="home-plan__card-copy">
                {planRooms.map((entry) => (
                  <RoomCopy key={entry.id} room={entry} sizer />
                ))}
                <RoomCopy key={room.id} room={room} />
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  )
}

export default FloorPlan
