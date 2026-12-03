import { useEffect, useRef, useState, type PointerEvent, type UIEvent } from 'react'
import './LabCardSlider.css'

const slides = [
  {
    id: 'percentage',
    category: 'MATH STUDY',
    metric: '72%',
    title: 'PERCENTAGE',
    subtitle: 'A CHANGE IN PERSPECTIVE',
    description: 'See the distance between two values without losing the detail.',
    theme: 'citrus',
    motif: 'percentage',
  },
  {
    id: 'plant-cycle',
    category: 'GROWTH STUDY',
    metric: '08 WEEKS',
    title: 'PLANT CYCLE',
    subtitle: 'SMALL CARE, NEW LEAVES',
    description: 'Notice how a little water and light reshape a quiet corner.',
    theme: 'mint',
    motif: 'plant',
  },
  {
    id: 'sleep-rhythm',
    category: 'REST STUDY',
    metric: '4 x 90',
    title: 'SLEEP RHYTHM',
    subtitle: 'MAKE ROOM FOR REST',
    description: 'Find a softer cadence for evenings, mornings, and the hours between.',
    theme: 'midnight',
    motif: 'moon',
  },
  {
    id: 'golden-hour',
    category: 'LIGHT STUDY',
    metric: '18:42',
    title: 'GOLDEN HOUR',
    subtitle: 'THE LAST WARM MINUTES',
    description: 'Keep an eye on the brief light that makes ordinary streets glow.',
    theme: 'sunset',
    motif: 'sun',
  },
  {
    id: 'focus-window',
    category: 'ATTENTION STUDY',
    metric: '25:00',
    title: 'FOCUS WINDOW',
    subtitle: 'ONE THING, THEN A BREATH',
    description: 'A clear stretch of attention can make a busy day feel lighter.',
    theme: 'lavender',
    motif: 'focus',
  },
  {
    id: 'brew-ratio',
    category: 'TASTE STUDY',
    metric: '1:16',
    title: 'BREW RATIO',
    subtitle: 'BALANCE IN THE CUP',
    description: 'A measured pour gives the small details room to show up.',
    theme: 'coffee',
    motif: 'brew',
  },
  {
    id: 'color-study',
    category: 'COLOR STUDY',
    metric: '03 HUES',
    title: 'COLOR NOTES',
    subtitle: 'THREE TONES, ONE MOOD',
    description: 'Build a palette that feels connected without fading into sameness.',
    theme: 'spectrum',
    motif: 'palette',
  },
  {
    id: 'tide-table',
    category: 'WATER STUDY',
    metric: '06:12',
    title: 'TIDE TABLE',
    subtitle: 'WORK WITH THE SHIFT',
    description: 'Read the changing edge between land, water, and time.',
    theme: 'tide',
    motif: 'tide',
  },
  {
    id: 'savings-pace',
    category: 'MONEY STUDY',
    metric: '$240',
    title: 'SAVINGS PACE',
    subtitle: 'SMALL STEPS, GROWING ROOM',
    description: 'A steady contribution can turn a distant goal into a visible path.',
    theme: 'rose',
    motif: 'coins',
  },
  {
    id: 'light-meter',
    category: 'CAMERA STUDY',
    metric: 'f/2.8',
    title: 'LIGHT METER',
    subtitle: 'EXPOSURE IS A CHOICE',
    description: 'Tune the aperture and let a little shadow do its work.',
    theme: 'silver',
    motif: 'lens',
  },
]

function LabCardSlider() {
  const sliderRef = useRef<HTMLDivElement>(null)
  const animationFrame = useRef<number | null>(null)
  const isSettling = useRef(false)
  const wrapTimeout = useRef<number | null>(null)
  const drag = useRef<{
    pointerId: number
    startX: number
    scrollLeft: number
    item: HTMLElement | null
    isMouse: boolean
    lastX: number
    lastTime: number
    velocity: number
  } | null>(null)
  const [isDragging, setIsDragging] = useState(false)
  const [isSettlingSlide, setIsSettlingSlide] = useState(false)

  useEffect(() => {
    const slider = sliderRef.current
    const items = slider?.querySelectorAll<HTMLElement>(
      '.lab-card-slider__item',
    )

    if (slider && items) {
      const firstSlide = items[slides.length]
      const sliderCenter =
        slider.getBoundingClientRect().left + slider.clientWidth / 2
      const firstSlideRect = firstSlide.getBoundingClientRect()

      slider.scrollLeft +=
        firstSlideRect.left + firstSlideRect.width / 2 - sliderCenter
    }

    return () => {
      if (animationFrame.current !== null) {
        cancelAnimationFrame(animationFrame.current)
      }
      if (wrapTimeout.current !== null) {
        window.clearTimeout(wrapTimeout.current)
      }
    }
  }, [])

  function setMagneticPosition(item: HTMLElement, clientX: number, clientY: number) {
    const visual = item.querySelector<HTMLElement>(
      '.lab-card-slider__visual',
    )
    if (!visual) return

    const rect = item.getBoundingClientRect()
    if (rect.width === 0 || rect.height === 0) return

    const x = ((clientX - rect.left) / rect.width - 0.5) * 2
    const y = ((clientY - rect.top) / rect.height - 0.5) * 2
    const directionX = Math.max(-1, Math.min(1, x))
    const directionY = Math.max(-1, Math.min(1, y))
    const magneticX = directionX * 4
    const magneticY = directionY * 4

    visual.style.setProperty('--magnetic-x', `${magneticX}px`)
    visual.style.setProperty('--magnetic-y', `${magneticY}px`)
    visual.style.setProperty('--text-magnetic-x', `${directionX * 6}px`)
    visual.style.setProperty('--text-magnetic-y', `${directionY * 6}px`)
    visual.style.setProperty('--icon-magnetic-x', `${directionX * 20}px`)
    visual.style.setProperty('--icon-magnetic-y', `${directionY * 20}px`)
  }

  function handleMagneticMove(event: PointerEvent<HTMLElement>) {
    if (event.pointerType !== 'mouse' || drag.current) return

    setMagneticPosition(
      event.currentTarget,
      event.clientX,
      event.clientY,
    )
  }

  function resetMagneticPosition(event: PointerEvent<HTMLElement>) {
    const visual = event.currentTarget.querySelector<HTMLElement>(
      '.lab-card-slider__visual',
    )
    visual?.style.setProperty('--magnetic-x', '0px')
    visual?.style.setProperty('--magnetic-y', '0px')
    visual?.style.setProperty('--text-magnetic-x', '0px')
    visual?.style.setProperty('--text-magnetic-y', '0px')
    visual?.style.setProperty('--icon-magnetic-x', '0px')
    visual?.style.setProperty('--icon-magnetic-y', '0px')
  }

  function getSlideScrollPosition(
    slider: HTMLDivElement,
    item: HTMLElement,
  ) {
    const sliderCenter =
      slider.getBoundingClientRect().left + slider.clientWidth / 2
    const rect = item.getBoundingClientRect()

    return slider.scrollLeft + rect.left + rect.width / 2 - sliderCenter
  }

  function wrapPosition(slider: HTMLDivElement) {
    const items = slider.querySelectorAll<HTMLElement>(
      '.lab-card-slider__item',
    )
    const firstSlide = items[slides.length]
    const previousSlide = items[slides.length - 1]
    const trailingSlides = items[slides.length * 2]
    const previousTrailingSlide = items[slides.length * 2 - 1]
    if (!firstSlide || !previousSlide || !trailingSlides || !previousTrailingSlide) {
      return
    }

    const cycleWidth =
      getSlideScrollPosition(slider, trailingSlides) -
      getSlideScrollPosition(slider, firstSlide)
    const firstSlideBoundary =
      (getSlideScrollPosition(slider, previousSlide) +
        getSlideScrollPosition(slider, firstSlide)) /
      2
    const trailingSlidesBoundary =
      (getSlideScrollPosition(slider, previousTrailingSlide) +
        getSlideScrollPosition(slider, trailingSlides)) /
      2

    if (!cycleWidth) return

    if (slider.scrollLeft < firstSlideBoundary) {
      slider.scrollLeft += cycleWidth
    } else if (slider.scrollLeft >= trailingSlidesBoundary) {
      slider.scrollLeft -= cycleWidth
    }
  }

  function snapToNearestSlide(slider: HTMLDivElement, velocity: number) {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches
    const projectedPosition =
      slider.scrollLeft + (prefersReducedMotion ? 0 : velocity / 0.004)
    const nearestSlide = Array.from(
      slider.querySelectorAll<HTMLElement>('.lab-card-slider__item'),
    )
      .map((item) => ({
        position: getSlideScrollPosition(slider, item),
      }))
      .reduce<{ position: number } | null>((nearest, item) => {
        if (!nearest) return item

        return Math.abs(item.position - projectedPosition) <
          Math.abs(nearest.position - projectedPosition)
          ? item
          : nearest
      }, null)

    if (!nearestSlide) return

    const targetPosition = nearestSlide.position
    const startPosition = slider.scrollLeft
    const distance = targetPosition - startPosition
    if (prefersReducedMotion || Math.abs(distance) < 1) {
      slider.scrollLeft = targetPosition
      wrapPosition(slider)
      return
    }

    isSettling.current = true
    setIsSettlingSlide(true)
    const duration = Math.min(
      500,
      Math.max(180, (Math.abs(distance) / Math.max(Math.abs(velocity), 0.4)) * 1.25),
    )
    let startTime: number | null = null

    function animateToSlide(time: number) {
      if (startTime === null) startTime = time
      const progress = Math.min((time - startTime) / duration, 1)
      const easedProgress = 1 - (1 - progress) ** 3

      slider.scrollLeft = startPosition + distance * easedProgress

      if (progress < 1) {
        animationFrame.current = requestAnimationFrame(animateToSlide)
        return
      }

      slider.scrollLeft = targetPosition
      wrapPosition(slider)
      animationFrame.current = null
      isSettling.current = false
      setIsSettlingSlide(false)
    }

    animationFrame.current = requestAnimationFrame(animateToSlide)
  }

  function handlePointerDown(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType === 'mouse' && event.button !== 0) return
    if (animationFrame.current !== null) {
      cancelAnimationFrame(animationFrame.current)
      animationFrame.current = null
    }
    isSettling.current = false
    setIsSettlingSlide(false)

    drag.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      scrollLeft: event.currentTarget.scrollLeft,
      item:
        event.target instanceof Element
          ? event.target.closest<HTMLElement>('.lab-card-slider__item')
          : null,
      isMouse: event.pointerType === 'mouse',
      lastX: event.clientX,
      lastTime: event.timeStamp,
      velocity: 0,
    }
    event.currentTarget.setPointerCapture(event.pointerId)
    setIsDragging(true)
  }

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    const activeDrag = drag.current
    if (!activeDrag || activeDrag.pointerId !== event.pointerId) return

    event.currentTarget.scrollLeft =
      activeDrag.scrollLeft - (event.clientX - activeDrag.startX)
    wrapPosition(event.currentTarget)
    if (activeDrag.isMouse && activeDrag.item) {
      setMagneticPosition(activeDrag.item, event.clientX, event.clientY)
    }

    const elapsed = event.timeStamp - activeDrag.lastTime
    if (elapsed > 0) {
      activeDrag.velocity = Math.max(
        -2.5,
        Math.min(2.5, -(event.clientX - activeDrag.lastX) / elapsed),
      )
    }
    activeDrag.lastX = event.clientX
    activeDrag.lastTime = event.timeStamp
  }

  function handlePointerEnd() {
    const activeDrag = drag.current
    if (!activeDrag) return

    drag.current = null
    setIsDragging(false)
    const slider = sliderRef.current
    if (!slider) return

    snapToNearestSlide(slider, activeDrag.velocity)
  }

  function handleScroll(event: UIEvent<HTMLDivElement>) {
    const slider = event.currentTarget

    if (!isSettling.current && drag.current === null) {
      if (wrapTimeout.current !== null) {
        window.clearTimeout(wrapTimeout.current)
      }

      wrapTimeout.current = window.setTimeout(() => {
        wrapTimeout.current = null
        if (isSettling.current || drag.current !== null) return
        wrapPosition(slider)
      }, 120)
    }
  }

  return (
    <div
      ref={sliderRef}
      className={`lab-card-slider${isDragging ? ' lab-card-slider--dragging' : ''}${isSettlingSlide ? ' lab-card-slider--settling' : ''}`}
      role="region"
      aria-label="Card studies carousel"
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerEnd}
      onPointerCancel={handlePointerEnd}
      onScroll={handleScroll}
    >
      <div className="lab-card-slider__track">
        {[-1, 0, 1].map((copy) =>
          slides.map((slide) => (
            <article
              className="lab-card-slider__item"
              key={`${copy}-${slide.id}`}
              aria-hidden={copy !== 0}
              tabIndex={copy === 0 ? 0 : -1}
              onPointerMove={handleMagneticMove}
              onPointerLeave={resetMagneticPosition}
            >
              <div
                className="lab-card-slider__visual"
                data-theme={slide.theme}
                data-motif={slide.motif}
              >
                <div className="lab-card-slider__art" aria-hidden="true">
                  <div className="lab-card-slider__grid">
                    <span />
                    <span />
                    <span />
                    <span />
                    <span />
                  </div>
                  <div className="lab-card-slider__icon">
                    <span className="lab-card-slider__shape lab-card-slider__shape--primary" />
                    <span className="lab-card-slider__shape lab-card-slider__shape--secondary" />
                    <span className="lab-card-slider__shape lab-card-slider__shape--tertiary" />
                  </div>
                </div>
                <div className="lab-card-slider__frame" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                  <span />
                </div>
                <div className="lab-card-slider__content">
                  <div className="lab-card-slider__meta">
                    <span className="lab-card-slider__meta-line" />
                    <span>{slide.category}</span>
                  </div>
                  <div className="lab-card-slider__main">
                    <span className="lab-card-slider__metric">{slide.metric}</span>
                    <h3 className="lab-card-slider__title">{slide.title}</h3>
                    <p className="lab-card-slider__subtitle">{slide.subtitle}</p>
                  </div>
                  <p className="lab-card-slider__description">
                    {slide.description}
                  </p>
                </div>
              </div>
            </article>
          )),
        )}
      </div>
    </div>
  )
}

export default LabCardSlider
