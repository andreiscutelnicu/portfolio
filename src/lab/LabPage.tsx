import { useEffect } from 'react'
import LabSlider from './LabSlider.tsx'
import LabMasonryGrid from './LabMasonryGrid.tsx'
import './LabPage.css'

const heroText =
  'NULLA FACILISI. CRAS NON VELIT NEC NISI VULPUTATE NONUMMY. MAECENAS TINCIDUNT LACUS AT VELIT. VIVAMUS VEL NULLA EGET EROS ELEMENTUM PELLENTESQUE.'

function LabPage() {
  useEffect(() => {
    document.title = 'Lab — Andrei Scutelnicu'
  }, [])

  return (
    <div className="lab-page">
      <header className="lab-header">
        <a href="/">Portfolio</a>
      </header>
      <main className="lab-main">
        <section className="lab-hero">
          <div className="lab-hero__sticky">
            <div className="lab-hero__text lab-hero__text--filled" aria-hidden="true">
              {heroText}
            </div>
            <img
              className="lab-hero__image"
              src="/lab-images/model3.png"
              alt=""
              width="2000"
              height="3000"
            />
            <span
              className="lab-hero__text lab-hero__text--outlined-black"
              aria-hidden="true"
            >
              {heroText}
            </span>
            <h1 className="lab-hero__text lab-hero__text--outlined">
              {heroText}
            </h1>
          </div>
        </section>
        <section className="lab-slider-section">
          <h2>Section 2</h2>
          <LabSlider />
        </section>
        <section className="lab-section-three">
          <h2>Masonry grid</h2>
          <LabMasonryGrid />
        </section>
      </main>
      <footer className="lab-footer">Lab</footer>
    </div>
  )
}

export default LabPage
