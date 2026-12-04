import { useEffect, type CSSProperties, type RefObject } from 'react'
import { usePrefersReducedMotion } from '../usePrefersReducedMotion'

/** Inline style that staggers a [data-reveal] element by the given delay. */
export function revealDelay(seconds: number) {
  return { '--aden-reveal-delay': `${seconds}s` } as CSSProperties
}

/**
 * Adds `is-revealed` to each `[data-reveal]` element inside the root as it
 * scrolls into view. Hidden states only apply while the root carries
 * `is-reveal-armed`, so with reduced motion everything renders in place.
 */
export function useScrollReveal(rootRef: RefObject<HTMLElement | null>) {
  const prefersReducedMotion = usePrefersReducedMotion()

  useEffect(() => {
    const root = rootRef.current
    if (!root || prefersReducedMotion) return

    // IntersectionObserver honours an element's own clip-path, and plates start
    // fully clipped, so they'd never register as visible. Watch their parent
    // instead; elements sharing a watched parent reveal together.
    const revealsByTarget = new Map<Element, Element[]>()
    root.querySelectorAll<HTMLElement>('[data-reveal]').forEach((element) => {
      const target = element.dataset.reveal === 'plate'
        ? element.parentElement ?? element
        : element
      revealsByTarget.set(target, [...(revealsByTarget.get(target) ?? []), element])
    })

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(({ isIntersecting, target }) => {
          if (!isIntersecting) return
          revealsByTarget.get(target)?.forEach((element) => element.classList.add('is-revealed'))
          observer.unobserve(target)
        })
      },
      { threshold: 0.15, rootMargin: '0px 0px -8% 0px' },
    )

    root.classList.add('is-reveal-armed')
    revealsByTarget.forEach((_, target) => observer.observe(target))

    return () => {
      observer.disconnect()
      root.classList.remove('is-reveal-armed')
    }
  }, [rootRef, prefersReducedMotion])
}
