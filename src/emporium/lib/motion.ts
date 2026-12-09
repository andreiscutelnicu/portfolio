import { useCallback, useEffect, useSyncExternalStore, type CSSProperties, type RefObject } from 'react'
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

type ProgressMode = 'pinned' | 'pass' | 'lead'

export function useScrollProgress(
  targetRef: RefObject<HTMLElement | null>,
  enabled: boolean,
  mode: ProgressMode,
  onProgress?: (progress: number) => void,
  endRef?: RefObject<HTMLElement | null>,
) {
  useEffect(() => {
    const target = targetRef.current
    if (!target || !enabled) return

    const endOffset = () => {
      let offset = 0
      for (let node = endRef?.current ?? null; node && node !== target; node = node.offsetParent as HTMLElement | null) {
        offset += node.offsetTop
      }
      return offset
    }

    let frame = 0
    const update = () => {
      frame = 0
      const rect = target.getBoundingClientRect()
      const viewport = window.innerHeight
      const progress =
        mode === 'lead'
          ? window.scrollY / Math.max(1, rect.top + window.scrollY + endOffset() - viewport * 0.8)
          : mode === 'pinned'
            ? rect.height > viewport
              ? -rect.top / (rect.height - viewport)
              : 1
            : (viewport * 0.85 - rect.top) / (rect.height + viewport * 0.35)
      const clamped = Math.min(1, Math.max(0, progress))
      target.style.setProperty('--progress', clamped.toFixed(4))
      onProgress?.(clamped)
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
      target.style.removeProperty('--progress')
    }
  }, [targetRef, enabled, mode, onProgress, endRef])
}

export function useCinematic(): boolean {
  const reducedMotion = usePrefersReducedMotion()
  const roomy = useMediaQuery('(min-width: 56.25em) and (min-height: 40em)')
  return roomy && !reducedMotion
}
