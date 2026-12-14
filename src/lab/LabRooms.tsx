import { useCallback, useRef, type CSSProperties, type FocusEvent } from 'react'
import { usePrefersReducedMotion } from '../usePrefersReducedMotion'
import { scrollToPinnedProgress, usePinnedProgress } from './labMotion.ts'
import { ROOMS } from './labRooms.ts'
import './LabRooms.css'

function panelProgress(track: HTMLElement, panel: HTMLElement) {
  const travel = track.scrollWidth - track.clientWidth
  const inset = Number.parseFloat(getComputedStyle(track).paddingLeft) || 0
  return travel > 0 ? Math.min(1, Math.max(0, (panel.offsetLeft - inset) / travel)) : 0
}

function LabRooms() {
  const roomsRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const activeRef = useRef(-1)
  const reducedMotion = usePrefersReducedMotion()
  const pinned = !reducedMotion

  const slide = useCallback((progress: number) => {
    const track = trackRef.current
    const rooms = roomsRef.current
    if (!track || !rooms) return
    const travel = track.scrollWidth - track.clientWidth
    const offset = progress * travel
    const width = track.clientWidth
    track.style.transform = `translate3d(${(-offset).toFixed(1)}px, 0, 0)`

    let active = 0
    let nearest = Infinity
    track.querySelectorAll<HTMLElement>('[data-panel]').forEach((panel, index) => {
      const centre = panel.offsetLeft + panel.offsetWidth / 2 - offset
      const distance = Math.max(-1.5, Math.min(1.5, (centre - width / 2) / width))
      panel.style.setProperty('--d', distance.toFixed(3))
      const frame = panel.querySelector<HTMLElement>('.lab-room__window')
      if (frame) {
        const left = panel.offsetLeft + frame.offsetLeft - offset
        const overflow = Math.max(0, -left, left + frame.offsetWidth - width)
        frame.style.setProperty('--out', Math.min(1, overflow / frame.offsetWidth).toFixed(3))
      }
      if (Math.abs(distance) < nearest) {
        nearest = Math.abs(distance)
        active = index
      }
    })

    if (active !== activeRef.current) {
      activeRef.current = active
      rooms.style.setProperty('--glow', active > 0 ? ROOMS[active - 1].tint : 'transparent')
      rooms.querySelectorAll('.lab-rooms__mark').forEach((mark, index) => {
        if (index === active - 1) mark.setAttribute('aria-current', 'true')
        else mark.removeAttribute('aria-current')
      })
    }
  }, [])

  usePinnedProgress(roomsRef, pinned, slide)

  function scrollToPanel(panel: HTMLElement, behavior: ScrollBehavior) {
    const rooms = roomsRef.current
    const track = trackRef.current
    if (!rooms || !track) return
    scrollToPinnedProgress(rooms, panelProgress(track, panel), behavior)
  }

  function goToRoom(index: number) {
    const panel = trackRef.current?.querySelectorAll<HTMLElement>('[data-panel]')[index + 1]
    if (panel) scrollToPanel(panel, 'smooth')
  }

  function bringIntoView(event: FocusEvent<HTMLElement>) {
    const target = event.target as HTMLElement
    if (!pinned || !target.matches(':focus-visible')) return
    const panel = target.closest<HTMLElement>('[data-panel]')
    if (panel) scrollToPanel(panel, 'instant')
  }

  return (
    <div
      className={`lab-rooms${pinned ? ' is-pinned' : ''}`}
      ref={roomsRef}
      style={{ '--panels': ROOMS.length + 1 } as CSSProperties}
    >
      <div className="lab-rooms__viewport">
        <div className="lab-rooms__track" ref={trackRef} onFocus={bringIntoView}>
          <div className="lab-rooms__intro" data-panel="">
            <p className="lab-study__eyebrow">Five panels · one progress value</p>
            <p className="lab-rooms__lede">
              Vertical scroll drives a horizontal track. Each panel measures its distance from the centre and scales,
              fades and drifts from that single number.
            </p>
            <span className="lab-rooms__hint" aria-hidden="true">
              Keep scrolling
            </span>
          </div>

          {ROOMS.map((room) => (
            <article
              className="lab-room"
              data-panel=""
              key={room.id}
              style={{ '--tint': room.tint } as CSSProperties}
              aria-labelledby={`lab-room-${room.id}`}
            >
              <span className="lab-room__numeral" aria-hidden="true">
                {room.numeral}
              </span>
              <div className="lab-room__window" aria-hidden="true">
                <span className={`lab-room__art lab-room__art--${room.id}`} />
              </div>
              <div className="lab-room__copy">
                <p className="lab-room__kind">
                  <span aria-hidden="true">{room.numeral} · </span>
                  {room.kind}
                </p>
                <h3 className="lab-room__name" id={`lab-room-${room.id}`}>
                  {room.name}
                </h3>
                <p className="lab-room__text">{room.text}</p>
              </div>
            </article>
          ))}
        </div>

        <nav className="lab-rooms__rail" aria-label="Panels">
          <ol className="lab-rooms__marks">
            {ROOMS.map((room, index) => (
              <li key={room.id}>
                <button type="button" className="lab-rooms__mark" onClick={() => goToRoom(index)}>
                  <span aria-hidden="true">{room.numeral}</span>
                  <span className="lab-sr-only">{room.name}</span>
                </button>
              </li>
            ))}
          </ol>
          <span className="lab-rooms__line" aria-hidden="true" />
        </nav>
      </div>
    </div>
  )
}

export default LabRooms
