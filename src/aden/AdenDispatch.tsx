import { revealDelay } from '../useScrollReveal.ts'

export default function AdenDispatch() {
  return (
    <section className="aden-dispatch" id="dispatch" aria-labelledby="aden-dispatch-title">
      <div className="aden-dispatch__seal" aria-hidden="true" data-reveal="seal">
        <span>ADEN</span>
        <span>39° N</span>
      </div>
      <div data-reveal="mist" style={revealDelay(0.15)}>
        <p className="aden-eyebrow">06 / A note from the margins</p>
        <h2 id="aden-dispatch-title">
          Not every ruin
          <br />
          <em>wants to be found.</em>
        </h2>
      </div>
      <p className="aden-dispatch__text" data-reveal="mist" style={revealDelay(0.3)}>
        The wind carries no voices here. Only the patient feeling that
        someone stood in this very place, a long time ago, and looked
        toward the same pale horizon.
      </p>
      <a className="aden-dispatch__back" href="#aden-top">
        Return to the beginning <span aria-hidden="true">↑</span>
      </a>
    </section>
  )
}
