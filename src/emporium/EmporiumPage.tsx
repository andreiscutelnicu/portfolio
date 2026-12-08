import { useEffect } from 'react'
import './EmporiumPage.css'
import { metaFor } from '../routeMeta.ts'

function EmporiumPage() {
  useEffect(() => {
    document.title = metaFor('/emporium').title
  }, [])

  return (
    <div className="emporium-page">
      <main>
        <h1 className="emporium-page__title">Emporium</h1>
      </main>
    </div>
  )
}

export default EmporiumPage
