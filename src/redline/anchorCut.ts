const SMOOTH_LIMIT = 1.5

const jumpTo = (target: HTMLElement) => {
  target.scrollIntoView({ behavior: 'instant', block: 'start' })
  if (window.location.hash !== `#${target.id}`) window.location.hash = target.id
}

export function installAnchorCut(page: HTMLElement) {
  const handleClick = (event: MouseEvent) => {
    if (event.defaultPrevented || event.button !== 0) return
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    const link = (event.target as Element | null)?.closest<HTMLAnchorElement>('a[href^="#"]')
    if (!link || !page.contains(link)) return
    const target = document.getElementById(decodeURIComponent(link.hash.slice(1)))
    if (!target) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const offset = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0
    const distance = target.getBoundingClientRect().top - offset
    if (Math.abs(distance) < window.innerHeight * SMOOTH_LIMIT) return

    event.preventDefault()
    const root = document.documentElement
    root.style.setProperty('scroll-behavior', 'auto')
    const restore = () => {
      root.style.removeProperty('scroll-behavior')
      delete root.dataset.redlineCut
    }
    if (!document.startViewTransition) {
      jumpTo(target)
      requestAnimationFrame(restore)
      return
    }
    root.dataset.redlineCut = distance > 0 ? 'down' : 'up'
    document.startViewTransition(() => jumpTo(target)).finished.finally(restore)
  }

  document.addEventListener('click', handleClick)
  return () => document.removeEventListener('click', handleClick)
}
