import { useEffect, useRef, useState, type PointerEvent, type UIEvent } from 'react'
import { labImages as slides } from './labImages.ts'
import './LabSlider.css'

const slideTitles = [
  'Window Seat',
  'City Tailoring',
  'After Dark',
  'Golden Light',
  'Color in Motion',
  'Off the Court',
  'Neon After Hours',
  'Through the Lens',
  'Graphic Lines',
  'Street Portrait',
]

function LabSlider() {
  const sliderRef = useRef<HTMLDivElement>(null)
  const animationFrame = useRef<number | null>(null)
  const isSettling = useRef(false)
  const wrapTimeout = useRef<number | null>(null)
  const activeIndexRef = useRef(0)
  const drag = useRef<{
    pointerId: number
    startX: number
    scrollLeft: number
    lastX: number
    lastTime: number
    velocity: number
  } | null>(null)
  const [isDragging, setIsDragging] = useState(false)
  const [isSettlingSlide, setIsSettlingSlide] = useState(false)
  const [progress, setProgress] = useState<{
    from: number
    to: number
    direction: 'up' | 'down'
  }>({ from: 0, to: 0, direction: 'up' })
  const [likedSlides, setLikedSlides] = useState<Set<number>>(() => new Set())
  const [burstingItem, setBurstingItem] = useState<string | null>(null)
  const burstTimeout = useRef<number | null>(null)

  useEffect(() => {
    const slider = sliderRef.current
    const items = slider?.querySelectorAll<HTMLElement>('.lab-slider__item')

    if (slider && items) {
      const firstSlide = items[slides.length]
      const sliderCenter =
        slider.getBoundingClientRect().left + slider.clientWidth / 2
      const firstSlideRect = firstSlide.getBoundingClientRect()

      slider.scrollLeft +=
        firstSlideRect.left + firstSlideRect.width / 2 - sliderCenter
      updateSlides(slider)
    }

    return () => {
      if (animationFrame.current !== null) {
        cancelAnimationFrame(animationFrame.current)
      }
      if (wrapTimeout.current !== null) {
        window.clearTimeout(wrapTimeout.current)
      }
      if (burstTimeout.current !== null) {
        window.clearTimeout(burstTimeout.current)
      }
    }
  }, [])

  function toggleLike(index: number, itemId: string) {
    const isLiked = likedSlides.has(index)

    setLikedSlides((currentLikes) => {
      const nextLikes = new Set(currentLikes)
      if (isLiked) {
        nextLikes.delete(index)
      } else {
        nextLikes.add(index)
      }
      return nextLikes
    })

    if (burstTimeout.current !== null) {
      window.clearTimeout(burstTimeout.current)
      burstTimeout.current = null
    }

    if (!isLiked) {
      setBurstingItem(itemId)
      burstTimeout.current = window.setTimeout(() => {
        setBurstingItem(null)
        burstTimeout.current = null
      }, 1000)
    } else {
      setBurstingItem(null)
    }
  }

  function updateSlides(slider: HTMLDivElement) {
    const center = slider.getBoundingClientRect().left + slider.clientWidth / 2
    const maxDistance = slider.clientWidth / 2
    const scaleExponent = 4
    const scaleRange = Math.expm1(scaleExponent)
    let nearestDistance = Number.POSITIVE_INFINITY
    let nearestIndex = 0

    slider
      .querySelectorAll<HTMLElement>('.lab-slider__visual')
      .forEach((visual, visualIndex) => {
        const rect = visual.getBoundingClientRect()
        const slideDistance = Math.abs(
          center - (rect.left + rect.width / 2),
        )
        const distance = Math.min(
          slideDistance / maxDistance,
          1,
        )
        const scaleProgress =
          Math.expm1(scaleExponent * (1 - distance)) / scaleRange

        visual.style.scale = String(1 + 0.2 * scaleProgress)
        const image = visual.querySelector('img')
        if (image) image.style.filter = `grayscale(${distance})`

        if (slideDistance < nearestDistance) {
          nearestDistance = slideDistance
          nearestIndex = visualIndex % slides.length
        }
      })

    if (activeIndexRef.current !== nearestIndex) {
      const previousIndex = activeIndexRef.current
      const forwardDistance =
        (nearestIndex - previousIndex + slides.length) % slides.length
      setProgress({
        from: previousIndex,
        to: nearestIndex,
        direction: forwardDistance <= slides.length / 2 ? 'up' : 'down',
      })
      activeIndexRef.current = nearestIndex
    }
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
    const items = slider.querySelectorAll<HTMLElement>('.lab-slider__item')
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

    function syncCycleStyles(sourceStart: number, targetStart: number) {
      for (let index = 0; index < slides.length; index += 1) {
        const source = items[sourceStart + index]?.querySelector<HTMLElement>(
          '.lab-slider__visual',
        )
        const target = items[targetStart + index]?.querySelector<HTMLElement>(
          '.lab-slider__visual',
        )
        if (!source || !target) continue

        target.style.scale = source.style.scale
        const sourceImage = source.querySelector('img')
        const targetImage = target.querySelector('img')
        if (sourceImage && targetImage) {
          targetImage.style.filter = sourceImage.style.filter
        }
      }
    }

    if (slider.scrollLeft < firstSlideBoundary) {
      syncCycleStyles(0, slides.length * 2)
      slider.scrollLeft += cycleWidth
    } else if (slider.scrollLeft >= trailingSlidesBoundary) {
      syncCycleStyles(slides.length * 2, slides.length)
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
      slider.querySelectorAll<HTMLElement>('.lab-slider__item'),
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
      updateSlides(slider)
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

      slider.scrollLeft =
        startPosition + distance * easedProgress

      if (progress < 1) {
        animationFrame.current = requestAnimationFrame(animateToSlide)
        return
      }

      slider.scrollLeft = targetPosition
      wrapPosition(slider)
      animationFrame.current = null
      isSettling.current = false
      setIsSettlingSlide(false)
      updateSlides(slider)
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

    const velocity = activeDrag.velocity
    drag.current = null
    setIsDragging(false)
    const activeSlider = sliderRef.current
    if (!activeSlider) return

    snapToNearestSlide(activeSlider, velocity)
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
        updateSlides(slider)
      }, 120)
    }

    updateSlides(slider)
  }

  return (
    <>
      <div
        ref={sliderRef}
        className={`lab-slider${isDragging ? ' lab-slider--dragging' : ''}${isSettlingSlide ? ' lab-slider--settling' : ''}`}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerEnd}
        onPointerCancel={handlePointerEnd}
        onScroll={handleScroll}
      >
        <div className="lab-slider__track">
          {[-1, 0, 1].map((copy) =>
            slides.map((slide, index) => (
              <div
                className="lab-slider__item"
                key={`${copy}-${slide}`}
                aria-hidden={copy !== 0}
              >
                <div className="lab-slider__visual">
                  <img
                    src={slide}
                    alt={copy === 0 ? `Fashion slide ${index + 1}` : ''}
                    draggable="false"
                  />
                  <div className="lab-slider__caption">
                    <span className="lab-slider__eyebrow">
                      STUDY {String(index + 1).padStart(2, '0')}
                    </span>
                    <h3 className="lab-slider__title">{slideTitles[index]}</h3>
                  </div>
                  <button
                    type="button"
                    className={`lab-slider__heart${likedSlides.has(index) ? ' lab-slider__heart--liked' : ''}${burstingItem === `${copy}-${index}` ? ' lab-slider__heart--bursting' : ''}`}
                    aria-label={`${likedSlides.has(index) ? 'Unlike' : 'Like'} fashion slide ${index + 1}`}
                    aria-pressed={likedSlides.has(index)}
                    tabIndex={copy === 0 ? 0 : -1}
                    onPointerDown={(event) => event.stopPropagation()}
                    onClick={(event) => {
                      event.stopPropagation()
                      toggleLike(index, `${copy}-${index}`)
                    }}
                  >
                    <span
                      className="lab-slider__heart-bloom"
                      aria-hidden="true"
                    />
                    <svg
                      className="lab-slider__heart-icon"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78Z" />
                    </svg>
                    {Array.from({ length: 14 }, (_, sparkIndex) => (
                      <span
                        className="lab-slider__heart-spark"
                        key={sparkIndex}
                        aria-hidden="true"
                      />
                    ))}
                  </button>
                </div>
              </div>
            )),
          )}
        </div>
      </div>

      <p
        className="lab-slider__progress"
        role="status"
        aria-label={`Slide ${progress.to + 1} of ${slides.length}`}
      >
        <span className="lab-slider__progress-number-window" aria-hidden="true">
          {progress.from !== progress.to && (
            <span
              className={`lab-slider__progress-number lab-slider__progress-number--exit-${progress.direction}`}
              key={`exit-${progress.from}-${progress.to}`}
            >
              {String(progress.from + 1).padStart(2, '0')}
            </span>
          )}
          <span
            className={`lab-slider__progress-number${progress.from === progress.to ? ' lab-slider__progress-number--static' : ` lab-slider__progress-number--enter-${progress.direction}`}`}
            key={`current-${progress.to}`}
          >
            {String(progress.to + 1).padStart(2, '0')}
          </span>
        </span>
        <span className="lab-slider__progress-divider" aria-hidden="true">
          /
        </span>
        <span aria-hidden="true">{String(slides.length).padStart(2, '0')}</span>
      </p>
    </>
  )
}

export default LabSlider
