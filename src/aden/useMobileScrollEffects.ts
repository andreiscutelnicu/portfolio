import { useEffect, type RefObject } from 'react'

export function useMobileScrollEffects(
  pageRef: RefObject<HTMLElement | null>,
  prefersReducedMotion: boolean,
) {
  useEffect(() => {
    if (prefersReducedMotion) return

    const mobileQuery = window.matchMedia('(hover: none) and (pointer: coarse)')
    if (!mobileQuery.matches) return

    const page = pageRef.current
    const hero = page?.querySelector<HTMLElement>('.aden-hero')
    const imagePlate = page?.querySelector<HTMLElement>('.aden-image-plate__figure')
    const siteCards = page
      ? Array.from(page.querySelectorAll<HTMLElement>('.aden-site'))
      : []
    if (!hero || !imagePlate || !siteCards.length) return

    let frameId = 0
    const clamp = (value: number) => Math.max(0, Math.min(1, value))
    const signedClamp = (value: number) => Math.max(-1, Math.min(1, value))

    const updateEffects = () => {
      frameId = 0
      const viewportHeight = window.innerHeight || 1
      const heroBounds = hero.getBoundingClientRect()
      const heroProgress = clamp(-heroBounds.top / Math.max(heroBounds.height, 1))
      const heroVisibility = clamp(
        1 -
          Math.abs(
            heroBounds.top + heroBounds.height / 2 - viewportHeight / 2,
          ) /
            (viewportHeight * 0.85),
      )
      const heroDrift = heroProgress - 0.5

      hero.style.setProperty(
        '--aden-light-opacity',
        `${0.2 + heroVisibility * 0.42}`,
      )
      hero.style.setProperty('--aden-light-x', `${34 + heroProgress * 38}%`)
      hero.style.setProperty('--aden-light-y', `${34 + heroProgress * 22}%`)
      hero.style.setProperty('--aden-distant-x', `${heroDrift * -14}px`)
      hero.style.setProperty('--aden-distant-y', `${heroDrift * -22}px`)
      hero.style.setProperty('--aden-mid-x', `${heroDrift * -24}px`)
      hero.style.setProperty('--aden-mid-y', `${heroDrift * -34}px`)
      hero.style.setProperty('--aden-near-x', `${heroDrift * -34}px`)
      hero.style.setProperty('--aden-near-y', `${heroDrift * -46}px`)

      const plateBounds = imagePlate.getBoundingClientRect()
      const plateProgress = clamp(
        (viewportHeight - plateBounds.top) /
          (viewportHeight + Math.max(plateBounds.height, 1)),
      )
      const plateDrift = (plateProgress - 0.5) * 3
      const frame = imagePlate.querySelector<HTMLElement>('.aden-image-plate__frame')
      const frameBounds = frame?.getBoundingClientRect()
      const shineX = Math.max(0, Math.min(100, 50 + plateDrift * 100))
      const shineY = Math.max(0, Math.min(100, 50 - plateDrift * 72))

      imagePlate.style.setProperty(
        '--aden-plate-tilt-x',
        `${plateDrift * -10}deg`,
      )
      imagePlate.style.setProperty(
        '--aden-plate-tilt-y',
        `${plateDrift * 12}deg`,
      )
      imagePlate.style.setProperty(
        '--aden-plate-shine-angle',
        `${115 + plateDrift * 70}deg`,
      )
      imagePlate.style.setProperty('--aden-plate-shine-x', `${shineX}%`)
      imagePlate.style.setProperty('--aden-plate-shine-y', `${shineY}%`)
      imagePlate.style.setProperty(
        '--reflection-opacity',
        `${0.58 + plateProgress * 0.2}`,
      )
      imagePlate.style.setProperty(
        '--aden-plate-shine-opacity',
        `${(frameBounds ? 0.42 : 0) + plateProgress * 0.4}`,
      )

      siteCards.forEach((card) => {
        const cardBounds = card.getBoundingClientRect()
        const cardCenter = cardBounds.top + cardBounds.height / 2
        const cardFocus = clamp(
          1 - Math.abs(cardCenter - viewportHeight / 2) / (viewportHeight * 0.62),
        )
        const cardDrift = signedClamp(
          (cardCenter - viewportHeight / 2) / (viewportHeight * 0.62),
        )

        card.style.setProperty('--aden-image-x', `${cardDrift * -18}px`)
        card.style.setProperty('--aden-image-y', `${cardDrift * -18}px`)
        card.style.setProperty('--aden-copy-x', `${cardDrift * -11}px`)
        card.style.setProperty('--aden-copy-y', `${cardDrift * -11}px`)
        card.classList.toggle('is-scroll-active', cardFocus > 0.35)
      })
    }

    const requestUpdate = () => {
      if (frameId) return
      frameId = window.requestAnimationFrame(updateEffects)
    }

    const resetEffects = () => {
      if (frameId) window.cancelAnimationFrame(frameId)
      for (const property of [
        '--aden-light-opacity',
        '--aden-light-x',
        '--aden-light-y',
        '--aden-distant-x',
        '--aden-distant-y',
        '--aden-mid-x',
        '--aden-mid-y',
        '--aden-near-x',
        '--aden-near-y',
        '--aden-plate-tilt-x',
        '--aden-plate-tilt-y',
        '--aden-plate-shine-angle',
        '--aden-plate-shine-x',
        '--aden-plate-shine-y',
        '--aden-plate-shine-opacity',
        '--reflection-opacity',
      ]) {
        hero.style.removeProperty(property)
        imagePlate.style.removeProperty(property)
      }
      siteCards.forEach((card) => {
        card.classList.remove('is-scroll-active')
        for (const property of [
          '--aden-image-x',
          '--aden-image-y',
          '--aden-copy-x',
          '--aden-copy-y',
        ]) {
          card.style.removeProperty(property)
        }
      })
    }

    updateEffects()
    window.addEventListener('scroll', requestUpdate, { passive: true })
    window.addEventListener('resize', requestUpdate, { passive: true })

    return () => {
      window.removeEventListener('scroll', requestUpdate)
      window.removeEventListener('resize', requestUpdate)
      resetEffects()
    }
  }, [pageRef, prefersReducedMotion])
}
