import { useCallback, useEffect, useState, useSyncExternalStore, type CSSProperties, type RefObject } from 'react'
import { usePrefersReducedMotion } from '../../usePrefersReducedMotion.ts'

export function revealDelay(seconds: number): CSSProperties {
  return { '--emporium-delay': `${seconds}s` } as CSSProperties
}

export function useMediaQuery(query: string): boolean {
  const subscribe = useCallback(
    (onChange: () => void) => {
      const list = window.matchMedia(query)
      list.addEventListener('change', onChange)
      return () => list.removeEventListener('change', onChange)
    },
    [query],
  )
  return useSyncExternalStore(subscribe, () => window.matchMedia(query).matches)
}

export function useReveal(rootRef: RefObject<HTMLElement | null>) {
  const reducedMotion = usePrefersReducedMotion()

  useEffect(() => {
    const root = rootRef.current
    if (!root || reducedMotion) return

    const targets = new Map<Element, HTMLElement[]>()
    root.querySelectorAll<HTMLElement>('[data-reveal]').forEach((element) => {
      const target = element.dataset.reveal === 'clip' ? (element.parentElement ?? element) : element
      targets.set(target, [...(targets.get(target) ?? []), element])
    })

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(({ isIntersecting, target }) => {
          if (!isIntersecting) return
          targets.get(target)?.forEach((element) => element.classList.add('is-revealed'))
          observer.unobserve(target)
        })
      },
      { threshold: 0.2, rootMargin: '0px 0px -8% 0px' },
    )

    root.classList.add('is-reveal-armed')
    targets.forEach((_, target) => observer.observe(target))

    return () => {
      observer.disconnect()
      root.classList.remove('is-reveal-armed')
    }
  }, [rootRef, reducedMotion])
}

export function useStickySteps(
  sectionRef: RefObject<HTMLElement | null>,
  stepCount: number,
  enabled: boolean,
): number {
  const [scrollStep, setScrollStep] = useState(0)

  useEffect(() => {
    const section = sectionRef.current
    if (!section || !enabled) return

    let frame = 0
    const update = () => {
      frame = 0
      const rect = section.getBoundingClientRect()
      const travel = rect.height - window.innerHeight
      const progress = travel > 0 ? Math.min(1, Math.max(0, -rect.top / travel)) : 1
      section.style.setProperty('--progress', progress.toFixed(4))
      setScrollStep(Math.min(stepCount - 1, Math.floor(progress * stepCount)))
    }
    const request = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }

    request()
    window.addEventListener('scroll', request, { passive: true })
    window.addEventListener('resize', request)
    return () => {
      if (frame) cancelAnimationFrame(frame)
      window.removeEventListener('scroll', request)
      window.removeEventListener('resize', request)
      section.style.removeProperty('--progress')
    }
  }, [sectionRef, stepCount, enabled])

  return enabled ? scrollStep : stepCount - 1
}
