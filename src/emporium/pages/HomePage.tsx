import { Link } from 'react-router'
import { paths } from '../app/paths.ts'
import { collections } from '../catalog/collections.ts'
import { getFeaturedProducts } from '../catalog/queries.ts'
import PageIntro from '../components/PageIntro.tsx'
import Placeholder from '../components/Placeholder.tsx'
import ProductGrid from '../components/ProductGrid.tsx'
import { useDocumentTitle } from '../lib/hooks.ts'

function HomePage() {
  useDocumentTitle()

  return (
    <div className="emporium-container emporium-stack">
      <PageIntro eyebrow="The house of extraordinary objects" title="Extraordinary Objects. Unwritten Histories.">
        <p>
          EMPORIUM examines, records and places rare artefacts with their next keepers. Every lot carries
          our hallmark.
        </p>
        <Link className="emporium-button" to={paths.allProducts}>
          View the artefacts
        </Link>
      </PageIntro>

      <section className="emporium-section" aria-labelledby="home-acquisitions">
        <h2 className="emporium-section__title" id="home-acquisitions">
          New acquisitions
        </h2>
        <ProductGrid products={getFeaturedProducts()} />
      </section>

      <section className="emporium-section" aria-labelledby="home-collections">
        <h2 className="emporium-section__title" id="home-collections">
          Collections
        </h2>
        <ul className="emporium-collection-list">
          {collections.map((collection) => (
            <li key={collection.slug}>
              <Link to={paths.collection(collection.slug)}>
                <span className="emporium-collection-list__name">{collection.name}</span>
                <span className="emporium-collection-list__summary">{collection.summary}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <Placeholder
        title="The hallmark"
        note="How the house examines, records and stamps each artefact: monogram, lot number and date letter."
      />
      <Placeholder title="The House" note="An editorial section on EMPORIUM itself, with the gallery interior." />
    </div>
  )
}

export default HomePage
