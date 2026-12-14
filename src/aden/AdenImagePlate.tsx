import type { PointerEvent } from 'react'
import ReflectionEffect from '../ReflectionEffect.tsx'
import { revealDelay } from '../useScrollReveal.ts'

export default function AdenImagePlate({ prefersReducedMotion }: { prefersReducedMotion: boolean }) {
  function moveImagePlate(event: PointerEvent<HTMLElement>) {
    if (prefersReducedMotion || event.pointerType !== 'mouse') return

    const plate = event.currentTarget
    const bounds = plate.getBoundingClientRect()
    if (!bounds.width || !bounds.height) return

    const frame = plate.querySelector('.aden-image-plate__frame')
    const frameBounds = frame?.getBoundingClientRect()
    if (!frameBounds?.width || !frameBounds.height) return

    const horizontalPosition = ((event.clientX - bounds.left) / bounds.width) * 2 - 1
    const verticalPosition = ((event.clientY - bounds.top) / bounds.height) * 2 - 1
    const shineHorizontalPosition = Math.max(
      -1,
      Math.min(1, ((event.clientX - frameBounds.left) / frameBounds.width) * 2 - 1),
    )
    const shineVerticalPosition = Math.max(
      -1,
      Math.min(1, ((event.clientY - frameBounds.top) / frameBounds.height) * 2 - 1),
    )
    const pointerAngle =
      (Math.atan2(shineHorizontalPosition, -shineVerticalPosition) * 180) /
      Math.PI
    const shineAngle = (pointerAngle + 360) % 360
    const shineOpacity =
      Math.min(
        1,
        Math.hypot(shineHorizontalPosition, shineVerticalPosition),
      ) * 0.85

    plate.style.setProperty(
      '--aden-plate-tilt-x',
      `${-verticalPosition * 6}deg`,
    )
    plate.style.setProperty(
      '--aden-plate-tilt-y',
      `${horizontalPosition * 6}deg`,
    )
    plate.style.setProperty('--aden-plate-shine-angle', `${shineAngle}deg`)
    plate.style.setProperty(
      '--aden-plate-shine-x',
      `${((1 + shineHorizontalPosition) / 2) * 100}%`,
    )
    plate.style.setProperty(
      '--aden-plate-shine-y',
      `${((1 + shineVerticalPosition) / 2) * 100}%`,
    )
    plate.style.setProperty('--aden-plate-shine-opacity', `${shineOpacity}`)
  }

  function resetImagePlate(event: PointerEvent<HTMLElement>) {
    for (const property of [
      '--aden-plate-tilt-x',
      '--aden-plate-tilt-y',
      '--aden-plate-shine-opacity',
    ]) {
      event.currentTarget.style.removeProperty(property)
    }
  }

  return (
    <section
      className="aden-image-plate"
      id="aden-image-plate"
      aria-labelledby="aden-image-plate-title"
    >
      <div className="aden-image-plate__copy" data-reveal="mist">
        <p className="aden-eyebrow">FIELD STUDY / THE RIVER GATE</p>
        <h2 id="aden-image-plate-title">
          Two kings still <em>keeping the river.</em>
        </h2>
        <p>
          No one remembers their names. Boats still lower their sails to
          pass between them.
        </p>
      </div>
      <figure
        className="aden-image-plate__figure"
        data-reveal="mist"
        style={revealDelay(0.2)}
        onPointerMove={moveImagePlate}
        onPointerLeave={resetImagePlate}
      >
        <figcaption className="aden-image-plate__caption">
          <span>THE RIVER GATE</span>
          <span>BEFORE THE FOG LIFTS</span>
        </figcaption>
        <ReflectionEffect className="aden-image-plate__reflection">
          <div className="aden-image-plate__frame">
            <img
              src="/aden/river-kings.webp"
              srcSet="/aden/river-kings-800.webp 800w, /aden/river-kings.webp 1344w"
              sizes="(max-width: 760px) 92vw, 55vw"
              alt="Two colossal crowned stone kings seated either side of a misty river gorge, a single boat passing between them."
              width={1344}
              height={768}
              loading="lazy"
              decoding="async"
            />
          </div>
        </ReflectionEffect>
      </figure>
    </section>
  )
}
