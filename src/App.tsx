import { lazy, Suspense } from 'react'
import { Analytics } from '@vercel/analytics/react'
import PortfolioPage from './portfolio/PortfolioPage.tsx'
import { BASE_PATH as EMPORIUM_BASE } from './emporium/app/config.ts'
import './App.css'

const standalonePages = {
  '/lab': lazy(() => import('./lab/LabPage.tsx')),
  '/aden': lazy(() => import('./aden/AdenPage.tsx')),
  '/redline': lazy(() => import('./redline/RedlinePage.tsx')),
  [EMPORIUM_BASE]: lazy(() => import('./emporium/EmporiumApp.tsx')),
}

function App() {
  const pathname = window.location.pathname.replace(/\/+$/, '') || '/'
  const pageKey = pathname.startsWith(`${EMPORIUM_BASE}/`) ? EMPORIUM_BASE : pathname
  const Page = standalonePages[pageKey as keyof typeof standalonePages]
  if (!Page) {
    return (
      <>
        <PortfolioPage />
        <Analytics />
      </>
    )
  }

  return (
    <>
      <Suspense fallback={null}>
        <Page />
      </Suspense>
      <Analytics />
    </>
  )
}

export default App
