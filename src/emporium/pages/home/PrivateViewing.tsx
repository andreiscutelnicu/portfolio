import { Link } from 'react-router'
import { paths } from '../../app/paths.ts'
import Monogram from '../../components/Monogram.tsx'

function PrivateViewing() {
  return (
    <section className="home-viewing emporium-container" id="private-viewings" aria-labelledby="home-viewing-title">
      <div className="home-viewing__card" data-reveal="rise">
        <span className="home-viewing__seal" aria-hidden="true">
          <Monogram className="home-viewing__monogram" />
        </span>
        <p className="home-viewing__eyebrow">By appointment</p>
        <h2 className="home-viewing__title" id="home-viewing-title">
          Private viewings
        </h2>
        <p className="home-viewing__text">
          Any lot in the register can be brought to a quiet room in the house for an hour of unhurried examination. You
          may touch nothing, ask anything, and leave without deciding.
        </p>
        <dl className="home-viewing__terms">
          <div>
            <dt>Duration</dt>
            <dd>One hour</dd>
          </div>
          <div>
            <dt>Arranged</dt>
            <dd>By letter</dd>
          </div>
          <div>
            <dt>Obligation</dt>
            <dd>None</dd>
          </div>
        </dl>
        <Link className="home-viewing__cta" to={paths.allProducts}>
          Choose a lot to view
        </Link>
      </div>
    </section>
  )
}

export default PrivateViewing
