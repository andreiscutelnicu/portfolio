import { useEffect, useRef, useState, type PointerEvent, type UIEvent } from 'react'
import { labImages as slides } from './labImages.ts'
import './LabSlider.css'

function LabSlider() {
  const sliderRef = useRef<HTMLDivElement>(null)
  const animationFrame = useRef<number | null>(null)
  const isSettling = useRef(false)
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
    }
  }, [])

  function updateSlides(slider: HTMLDivElement) {
    const center = slider.getBoundingClientRect().left + slider.clientWidth / 2
    const maxDistance = slider.clientWidth / 2
    const scaleExponent = 4
    const scaleRange = Math.expm1(scaleExponent)

    slider
      .querySelectorAll<HTMLImageElement>('.lab-slider__item img')
      .forEach((image) => {
        const rect = image.getBoundingClientRect()
        const distance = Math.min(
          Math.abs(center - (rect.left + rect.width / 2)) / maxDistance,
          1,
        )
        const scaleProgress =
          Math.expm1(scaleExponent * (1 - distance)) / scaleRange

        image.style.scale = String(1 + 0.2 * scaleProgress)
        image.style.filter = `grayscale(${distance})`
      })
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
    if (!isSettling.current) wrapPosition(event.currentTarget)
    updateSlides(event.currentTarget)
  }

  return (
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
              <img
                src={slide}
                alt={copy === 0 ? `Fashion slide ${index + 1}` : ''}
                draggable="false"
              />
            </div>
          )),
        )}
      </div>
    </div>
  )
}

export default LabSlider
