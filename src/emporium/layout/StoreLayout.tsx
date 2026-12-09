import { useRef } from 'react'
import { Outlet, ScrollRestoration } from 'react-router'
import BagDrawer from '../components/BagDrawer.tsx'
import { useFocusOnNavigate } from '../lib/hooks.ts'
import SiteFooter from './SiteFooter.tsx'
import SiteHeader from './SiteHeader.tsx'

function StoreLayout() {
  const mainRef = useRef<HTMLElement>(null)
  useFocusOnNavigate(mainRef)

  return (
    <div className="emporium">
      <a className="emporium-skip" href="#emporium-main">
        Skip to content
      </a>
      <SiteHeader />
      <main className="emporium-main" id="emporium-main" ref={mainRef} tabIndex={-1}>
        <Outlet />
      </main>
      <SiteFooter />
      <BagDrawer />
      <ScrollRestoration />
    </div>
  )
}

export default StoreLayout
