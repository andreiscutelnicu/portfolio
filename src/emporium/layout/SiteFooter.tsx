import { Link } from 'react-router'
import { STORE_NAME } from '../app/config.ts'
import { paths } from '../app/paths.ts'
import { collections } from '../catalog/collections.ts'
import Monogram from '../components/Monogram.tsx'
import { profile } from '../../content.ts'

function SiteFooter() {
  return (
    <footer className="emporium-footer">
      <div className="emporium-footer__inner">
        <div className="emporium-footer__brand">
          <Monogram className="emporium-footer__mark" />
          <p className="emporium-footer__word">{STORE_NAME}</p>
          <p className="emporium-footer__tagline">Extraordinary Objects. Unwritten Histories.</p>
        </div>
        <nav className="emporium-footer__nav" aria-label="Footer">
          <ul>
            <li>
              <Link to={paths.allProducts}>All artefacts</Link>
            </li>
            {collections.map((collection) => (
              <li key={collection.slug}>
                <Link to={paths.collection(collection.slug)}>{collection.name}</Link>
              </li>
            ))}
            <li>
              <Link to={paths.cart}>Bag</Link>
            </li>
          </ul>
        </nav>
        <div className="emporium-footer__credit">
          <p>A fictional house and a design study by {profile.name}.</p>
          <ul>
            <li>
              <a href="/"><span aria-hidden="true">←</span> Portfolio</a>
            </li>
            <li>
              <a href={profile.cv} download>Download CV</a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  )
}

export default SiteFooter
