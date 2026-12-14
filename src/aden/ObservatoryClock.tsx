import { useEffect, useRef, useState } from 'react'
import { usePrefersReducedMotion } from '../usePrefersReducedMotion'

const OBSERVATION_ANIMATION_DURATION = 4000
const CLOCK_ANIMATION_STEPS = 28

function cubicBezierCoordinate(position: number, firstControl: number, secondControl: number) {
  const inverse = 1 - position
  return (
    3 * inverse ** 2 * position * firstControl +
    3 * inverse * position ** 2 * secondControl +
    position ** 3
  )
}

function getClockStepTime(progress: number) {
  let lower = 0
  let upper = 1

  for (let iteration = 0; iteration < 16; iteration += 1) {
    const midpoint = (lower + upper) / 2
    if (cubicBezierCoordinate(midpoint, 0, 1) < progress) {
      lower = midpoint
    } else {
      upper = midpoint
    }
  }

  return cubicBezierCoordinate((lower + upper) / 2, 0.42, 0.58)
}

export default function ObservatoryClock({ time }: { time: string }) {
  const prefersReducedMotion = usePrefersReducedMotion()
  const [frame, setFrame] = useState({
    from: time,
    to: time,
    duration: 0,
    tick: 0,
    settling: false,
  })
  const previousTime = useRef(time)

  useEffect(() => {
    if (prefersReducedMotion) {
      previousTime.current = time
      const timeoutId = window.setTimeout(() => {
        setFrame((current) => ({
          from: time,
          to: time,
          duration: 0,
          tick: current.tick + 1,
          settling: true,
        }))
      }, 0)
      return () => window.clearTimeout(timeoutId)
    }

    if (previousTime.current === time) {
      return
    }

    previousTime.current = time

    const targetMinutes =
      Number(time.slice(0, 2)) * 60 + Number(time.slice(3, 5))
    const timeoutIds: number[] = []

    for (let step = 1; step <= CLOCK_ANIMATION_STEPS; step += 1) {
      const progress = step / CLOCK_ANIMATION_STEPS
      const settledAt = Math.round(
        getClockStepTime(progress) * OBSERVATION_ANIMATION_DURATION,
      )
      const startedAt =
        step === 1
          ? 0
          : Math.round(
              getClockStepTime((step - 1) / CLOCK_ANIMATION_STEPS) *
                OBSERVATION_ANIMATION_DURATION,
            )
      const rollDuration = settledAt - startedAt

      timeoutIds.push(
        window.setTimeout(() => {
          const nextTime =
            step === CLOCK_ANIMATION_STEPS
              ? time
              : (() => {
                  const range = Math.ceil(720 * (1 - progress))
                  const offset =
                    Math.floor(Math.random() * (range * 2 + 1)) - range
                  const randomMinutes = (targetMinutes + offset + 1440) % 1440
                  const hours = String(Math.floor(randomMinutes / 60)).padStart(
                    2,
                    '0',
                  )
                  const minutes = String(randomMinutes % 60).padStart(2, '0')
                  return `${hours}:${minutes}`
                })()

          setFrame((current) => ({
            from: current.to,
            to: nextTime,
            duration: rollDuration,
            tick: current.tick + 1,
            settling: step === CLOCK_ANIMATION_STEPS,
          }))
        }, startedAt),
      )
    }

    return () => timeoutIds.forEach(window.clearTimeout)
  }, [prefersReducedMotion, time])

  const fromTime = prefersReducedMotion ? time : frame.from
  const visibleTime = prefersReducedMotion ? time : frame.to
  const speed =
    frame.duration < 75 ? 'fast' : frame.duration < 180 ? 'medium' : 'slow'

  return (
    <span className="aden-horizon__counter">
      {Array.from(visibleTime, (character, index) => {
        if (character === ':') {
          return (
            <span className="aden-horizon__separator" key={index}>
              {character}
            </span>
          )
        }

        const previousCharacter = fromTime[index] ?? character
        const direction = (index < 2 ? index : index - 1) % 2 === 0
          ? 'up'
          : 'down'

        return (
          <span
            className="aden-horizon__digit"
            data-direction={direction}
            data-settling={frame.settling}
            data-speed={speed}
            key={`${index}-${frame.tick}`}
          >
            {previousCharacter === character ? (
              character
            ) : (
              <>
                <span
                  className="aden-horizon__digit-out"
                  style={{ animationDuration: `${frame.duration}ms` }}
                >
                  {previousCharacter}
                </span>
                <span
                  className="aden-horizon__digit-in"
                  style={{ animationDuration: `${frame.duration}ms` }}
                >
                  {character}
                </span>
              </>
            )}
          </span>
        )
      })}
    </span>
  )
}
