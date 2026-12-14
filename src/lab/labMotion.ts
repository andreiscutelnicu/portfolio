import { useCallback, useEffect, useSyncExternalStore, type RefObject } from 'react'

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

export function usePinnedProgress(
  targetRef: RefObject<HTMLElement | null>,
  enabled: boolean,
  onProgress?: (progress: number) => void,
) {
  useEffect(() => {
    const target = targetRef.current
    if (!target || !enabled) return

    let frame = 0
    const update = () => {
      frame = 0
      const { top, height } = target.getBoundingClientRect()
      const travel = height - window.innerHeight
      const progress = travel > 0 ? Math.min(1, Math.max(0, -top / travel)) : 0
      target.style.setProperty('--progress', progress.toFixed(4))
      onProgress?.(progress)
    }
    const request = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', request, { passive: true })
    window.addEventListener('resize', request)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', request)
      window.removeEventListener('resize', request)
      target.style.removeProperty('--progress')
    }
  }, [targetRef, enabled, onProgress])
}

export function scrollToPinnedProgress(target: HTMLElement, progress: number, behavior: ScrollBehavior) {
  const top = target.getBoundingClientRect().top + window.scrollY
  window.scrollTo({ top: top + progress * (target.offsetHeight - window.innerHeight), behavior })
}
