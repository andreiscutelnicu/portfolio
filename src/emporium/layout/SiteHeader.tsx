import { useEffect, useRef } from 'react'
import { Link, NavLink, useLocation } from 'react-router'
import { STORE_NAME } from '../app/config.ts'
import { paths } from '../app/paths.ts'
import { collections } from '../catalog/collections.ts'
import CartLink from '../components/CartLink.tsx'
import Monogram from '../components/Monogram.tsx'
import SearchButton from '../components/SearchButton.tsx'

function useHeaderTone() {
  const headerRef = useRef<HTMLElement>(null)
  const { pathname } = useLocation()

  useEffect(() => {
    const header = headerRef.current
    if (!header) return
    let frame = 0
    const update = () => {
      frame = 0
      const probe = document.elementFromPoint(window.innerWidth / 2, header.offsetHeight + 2)
      const tone = probe?.closest<HTMLElement>('[data-tone]')?.dataset.tone ?? 'light'
      if (header.dataset.tone !== tone) header.dataset.tone = tone
    }
    const request = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    request()
    window.addEventListener('scroll', request, { passive: true })
    window.addEventListener('resize', request)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', request)
      window.removeEventListener('resize', request)
    }
  }, [pathname])

  return headerRef
}

function useNavScroller() {
  const listRef = useRef<HTMLUListElement>(null)
  const { pathname } = useLocation()

  useEffect(() => {
    const list = listRef.current
    if (!list) return
    const active = list.querySelector<HTMLElement>('[aria-current="page"]')
    if (active) {
      const start = parseFloat(getComputedStyle(list).scrollPaddingInlineStart) || 0
      list.scrollLeft = Math.max(0, active.offsetLeft - list.offsetLeft - start)
    }
    const update = () => {
      list.classList.toggle('is-scrolled-end', list.scrollLeft + list.clientWidth >= list.scrollWidth - 2)
    }
    update()
    list.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      list.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [pathname])

  return listRef
}

function SiteHeader() {
  const headerRef = useHeaderTone()
  const navListRef = useNavScroller()

  return (
    <header className="emporium-header" ref={headerRef}>
      <div className="emporium-header__bar">
        <Link className="emporium-brand" to={paths.home}>
          <Monogram className="emporium-brand__mark" />
          <span className="emporium-brand__word">{STORE_NAME}</span>
        </Link>
        <SearchButton />
        <CartLink />
        <nav className="emporium-nav" aria-label="Collections">
          <ul ref={navListRef}>
            <li>
              <NavLink to={paths.allProducts} viewTransition>
                All artefacts
              </NavLink>
            </li>
            {collections.map((collection) => (
              <li key={collection.slug}>
                <NavLink to={paths.collection(collection.slug)} viewTransition>
                  {collection.name}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}

export default SiteHeader
