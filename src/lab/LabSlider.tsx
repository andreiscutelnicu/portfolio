import { useEffect, useRef, useState, type PointerEvent, type UIEvent } from 'react'
import { labImages as slides } from './labImages.ts'
import './LabSlider.css'

function LabSlider() {
  const sliderRef = useRef<HTMLDivElement>(null)
  const animationFrame = useRef<number | null>(null)
  const drag = useRef<{
    pointerId: number
    startX: number
    scrollLeft: number
    lastX: number
    lastTime: number
    velocity: number
  } | null>(null)
  const [isDragging, setIsDragging] = useState(false)

  useEffect(() => {
    const slider = sliderRef.current
    const items = slider?.querySelectorAll<HTMLElement>('.lab-slider__item')

    if (slider && items) {
      slider.scrollLeft = items[slides.length].offsetLeft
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

  function wrapPosition(slider: HTMLDivElement) {
    const items = slider.querySelectorAll<HTMLElement>('.lab-slider__item')
    const firstSlide = items[slides.length]
    const trailingSlides = items[slides.length * 2]
    const cycleWidth = trailingSlides.offsetLeft - firstSlide.offsetLeft

    if (!cycleWidth) return
    if (slider.scrollLeft < firstSlide.offsetLeft) {
      slider.scrollLeft += cycleWidth
    } else if (slider.scrollLeft >= trailingSlides.offsetLeft) {
      slider.scrollLeft -= cycleWidth
    }
  }

  function handlePointerDown(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType === 'mouse' && event.button !== 0) return
    if (animationFrame.current !== null) {
      cancelAnimationFrame(animationFrame.current)
      animationFrame.current = null
    }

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
    let velocity = drag.current?.velocity ?? 0
    drag.current = null
    setIsDragging(false)
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let previousTime = performance.now()
    function coast(time: number) {
      const slider = sliderRef.current
      if (!slider) return

      const elapsed = Math.min(time - previousTime, 32)
      previousTime = time
      slider.scrollLeft += velocity * elapsed
      wrapPosition(slider)
      velocity *= Math.exp(-0.004 * elapsed)

      if (Math.abs(velocity) > 0.02) {
        animationFrame.current = requestAnimationFrame(coast)
      } else {
        animationFrame.current = null
      }
    }

    if (Math.abs(velocity) > 0.02) {
      animationFrame.current = requestAnimationFrame(coast)
    }
  }

  function handleScroll(event: UIEvent<HTMLDivElement>) {
    wrapPosition(event.currentTarget)
    updateSlides(event.currentTarget)
  }

  return (
    <div
      ref={sliderRef}
      className={`lab-slider${isDragging ? ' lab-slider--dragging' : ''}`}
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
