import { Link, NavLink } from 'react-router'
import { STORE_NAME } from '../app/config.ts'
import { paths } from '../app/paths.ts'
import { collections } from '../catalog/collections.ts'
import CartLink from '../components/CartLink.tsx'
import Monogram from '../components/Monogram.tsx'
import SearchButton from '../components/SearchButton.tsx'

function SiteHeader() {
  return (
    <header className="emporium-header">
      <div className="emporium-header__bar">
        <Link className="emporium-brand" to={paths.home}>
          <Monogram className="emporium-brand__mark" />
          <span className="emporium-brand__word">{STORE_NAME}</span>
        </Link>
        <SearchButton />
        <CartLink />
        <nav className="emporium-nav" aria-label="Collections">
          <ul>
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
