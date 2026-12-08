import { useState } from 'react'
import { revealDelay } from '../../lib/motion.ts'
import { rooms } from './homeContent.ts'

const shapes: Record<string, string> = {
  vestibule: 'M340 470H460V550H340Z',
  hall: 'M300 250H500V470H300Z',
  armoury: 'M80 250H300V470H80Z',
  library: 'M500 250H720V470H500Z',
  laboratory: 'M80 110H300V250H80Z',
  chapel: 'M300 250V110A100 100 0 0 1 500 110V250Z',
  assay: 'M500 110H720V250H500Z',
}

const labels: Record<string, [number, number]> = {
  vestibule: [400, 515],
  hall: [400, 410],
  armoury: [190, 365],
  library: [610, 450],
  laboratory: [190, 185],
  chapel: [400, 160],
  assay: [610, 185],
}

const columns = [330, 365, 400, 435, 470].flatMap((x) => [
  [x, 280],
  [x, 440],
])

function FloorPlan() {
  const [selected, setSelected] = useState('hall')
  const room = rooms.find((entry) => entry.id === selected) ?? rooms[0]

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

        <div className="home-plan__sheet">
          <div className="home-plan__drawing" data-reveal="clip">
            <svg viewBox="0 0 800 620" className="home-plan__svg" aria-hidden="true" focusable="false">
              <g className="home-plan__grid">
                {Array.from({ length: 17 }, (_, index) => (
                  <path key={`v${index}`} d={`M${index * 50} 0V620`} />
                ))}
                {Array.from({ length: 13 }, (_, index) => (
                  <path key={`h${index}`} d={`M0 ${index * 50}H800`} />
                ))}
              </g>
              <path className="home-plan__outer" d="M70 100H290V100A110 110 0 0 1 510 100H730V480H470V560H330V480H70Z" />
              {Object.entries(shapes).map(([id, d]) => (
                <path
                  key={id}
                  className="home-plan__room"
                  data-selected={id === selected || undefined}
                  d={d}
                  onPointerEnter={() => setSelected(id)}
                  onClick={() => setSelected(id)}
                />
              ))}
              <path className="home-plan__door" d="M380 550H420M300 350V380M500 350V380M380 470H420M380 250H420M190 250H220M600 250H630" />
              <circle className="home-plan__dome" cx="610" cy="360" r="62" />
              <rect className="home-plan__table" x="385" y="320" width="30" height="80" />
              {columns.map(([x, y]) => (
                <rect key={`${x}-${y}`} className="home-plan__column" x={x - 4} y={y - 4} width="8" height="8" />
              ))}
              {Object.entries(labels).map(([id, [x, y]]) => (
                <text key={id} className="home-plan__label" data-selected={id === selected || undefined} x={x} y={y}>
                  {rooms.find((entry) => entry.id === id)?.name.replace('The ', '')}
                </text>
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
              {rooms.map((entry) => (
                <li key={entry.id}>
                  <button
                    type="button"
                    className="home-plan__room-button"
                    aria-pressed={entry.id === selected}
                    aria-controls="home-plan-detail"
                    onClick={() => setSelected(entry.id)}
                    onFocus={() => setSelected(entry.id)}
                  >
                    {entry.name}
                  </button>
                </li>
              ))}
            </ul>
            <div className="home-plan__detail" id="home-plan-detail" aria-live="polite">
              <p className="emporium-label">{room.wing}</p>
              <h3 className="home-plan__room-name">{room.name}</h3>
              <p className="home-plan__room-text">{room.text}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default FloorPlan
