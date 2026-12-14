import { useEffect, useRef } from 'react'

export default function GridWarp() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const context = canvas?.getContext('2d')
    const page = canvas?.closest<HTMLElement>('.portfolio-page')
    if (!canvas || !context || !page) return

    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0, strength: 0, target: 0 }
    const spacing = 48
    const radius = 230
    let frame = 0

    const warp = (x: number, y: number) => {
      if (pointer.strength < 0.001) return { x, y }
      const offsetX = x - pointer.x
      const offsetY = y - pointer.y
      const distance = Math.hypot(offsetX, offsetY)
      const influence =
        pointer.strength * Math.exp(-(distance * distance) / (2 * radius ** 2))
      const factor = 1 - influence * 0.28
      return {
        x: pointer.x + offsetX * factor,
        y: pointer.y + offsetY * factor,
      }
    }

    const draw = () => {
      const width = window.innerWidth
      const height = window.innerHeight
      const styles = getComputedStyle(page)
      const color = styles.getPropertyValue('--grid-line').trim()
      const alpha = Number.parseFloat(
        styles.getPropertyValue('--grid-alpha').trim(),
      )
      context.clearRect(0, 0, width, height)
      context.strokeStyle = color
      context.globalAlpha = Number.isFinite(alpha) ? alpha : 0.04
      context.lineWidth = 1

      for (let x = -spacing; x <= width + spacing; x += spacing) {
        context.beginPath()
        for (let y = -spacing; y <= height + spacing; y += 12) {
          const point = warp(x, y)
          if (y === -spacing) context.moveTo(point.x, point.y)
          else context.lineTo(point.x, point.y)
        }
        context.stroke()
      }

      for (let y = -spacing; y <= height + spacing; y += spacing) {
        context.beginPath()
        for (let x = -spacing; x <= width + spacing; x += 12) {
          const point = warp(x, y)
          if (x === -spacing) context.moveTo(point.x, point.y)
          else context.lineTo(point.x, point.y)
        }
        context.stroke()
      }
    }

    const step = () => {
      frame = 0
      pointer.x += (pointer.targetX - pointer.x) * 0.12
      pointer.y += (pointer.targetY - pointer.y) * 0.12
      pointer.strength += (pointer.target - pointer.strength) * 0.08
      draw()
      const settled =
        Math.abs(pointer.targetX - pointer.x) < 0.3 &&
        Math.abs(pointer.targetY - pointer.y) < 0.3 &&
        Math.abs(pointer.target - pointer.strength) < 0.002
      if (settled) {
        pointer.x = pointer.targetX
        pointer.y = pointer.targetY
        pointer.strength = pointer.target
      } else {
        frame = requestAnimationFrame(step)
      }
    }

    const requestDraw = () => {
      if (frame) return
      frame = requestAnimationFrame(step)
    }

    const themeObserver = new MutationObserver(requestDraw)
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    })

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')

    const handleMouseMove = (event: globalThis.MouseEvent) => {
      if (reducedMotion.matches) {
        if (pointer.strength > 0) {
          pointer.strength = pointer.target = 0
          requestDraw()
        }
        return
      }
      pointer.targetX = event.clientX
      pointer.targetY = event.clientY
      if (pointer.strength < 0.001) {
        pointer.x = pointer.targetX
        pointer.y = pointer.targetY
      }
      pointer.target = 1
      requestDraw()
    }

    const handleMouseLeave = () => {
      pointer.target = 0
      requestDraw()
    }

    const handleResize = () => {
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = window.innerWidth * pixelRatio
      canvas.height = window.innerHeight * pixelRatio
      canvas.style.width = `${window.innerWidth}px`
      canvas.style.height = `${window.innerHeight}px`
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0)
      draw()
    }

    handleResize()
    window.addEventListener('mousemove', handleMouseMove)
    document.documentElement.addEventListener('mouseleave', handleMouseLeave)
    window.addEventListener('resize', handleResize)
    return () => {
      if (frame) cancelAnimationFrame(frame)
      themeObserver.disconnect()
      window.removeEventListener('mousemove', handleMouseMove)
      document.documentElement.removeEventListener('mouseleave', handleMouseLeave)
      window.removeEventListener('resize', handleResize)
    }
  }, [])

  return <canvas ref={canvasRef} className="grid-warp" aria-hidden="true" />
}
