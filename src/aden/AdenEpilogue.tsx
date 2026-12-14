import { revealDelay } from '../useScrollReveal.ts'

export default function AdenEpilogue() {
  return (
    <section
      className="aden-epilogue"
      id="aden-epilogue"
      aria-labelledby="aden-epilogue-title"
    >
      <div className="aden-epilogue__meta" data-reveal="mist">
        <p>07 / THE FINAL RECORD</p>
        <p>NO ROAD BEYOND THE RIVER</p>
      </div>
      <div className="aden-epilogue__statement">
        <h2 id="aden-epilogue-title" data-reveal="mist">
          When the last light
          <br />
          <em>went out.</em>
        </h2>
        <div data-reveal="mist" style={revealDelay(0.2)}>
          <p className="aden-epilogue__aside">A FRAGMENT FROM THE FINAL PAGE</p>
          <p className="aden-epilogue__intro">
            By morning, the causeway had vanished beneath the river. No
            footprints crossed the far bank.
          </p>
        </div>
      </div>

      <ol className="aden-epilogue__steps" data-reveal="line">
        <li data-reveal="mist" style={revealDelay(0.15)}>
          <span>01 / THE LAST WATCH</span>
          <h3>One lamp stayed lit.</h3>
          <p>It burned atop the western tower long after the streets below fell silent.</p>
        </li>
        <li data-reveal="mist" style={revealDelay(0.30)}>
          <span>02 / THE CROSSING</span>
          <h3>The river took the road.</h3>
          <p>By dawn, water covered the causeway, though the rain had stopped at midnight.</p>
        </li>
        <li data-reveal="mist" style={revealDelay(0.45)}>
          <span>03 / THE BLANK PAGE</span>
          <h3>No name survived.</h3>
          <p>Every map kept the river. None could place the city beyond it.</p>
        </li>
      </ol>

      <div className="aden-epilogue__footer" data-reveal="line">
        <p>THE LAST ENTRY <span>NO NAME REMAINED.</span></p>
        <a href="#aden-top">
          Return to the first mark
          <span aria-hidden="true">↑</span>
        </a>
      </div>
    </section>
  )
}
