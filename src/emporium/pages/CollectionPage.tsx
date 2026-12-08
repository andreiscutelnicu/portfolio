import { useParams } from 'react-router'
import { getCollection, getProductsInCollection } from '../catalog/queries.ts'
import type { Collection } from '../catalog/types.ts'
import PageIntro from '../components/PageIntro.tsx'
import Placeholder from '../components/Placeholder.tsx'
import ProductGrid from '../components/ProductGrid.tsx'
import { useDocumentTitle } from '../lib/hooks.ts'
import NotFoundPage from './NotFoundPage.tsx'

function CollectionView({ collection }: { collection?: Collection }) {
  const title = collection?.name ?? 'All artefacts'
  useDocumentTitle(title)

  const products = getProductsInCollection(collection?.slug)
  const count = `${products.length} ${products.length === 1 ? 'lot' : 'lots'}`

  return (
    <div className="emporium-container emporium-stack">
      <PageIntro eyebrow={collection ? `Collection · ${count}` : `The full register · ${count}`} title={title}>
        <p>{collection?.summary ?? 'Every artefact currently held by the house.'}</p>
      </PageIntro>
      <Placeholder title="Filter and sort" note="Collection, price and search controls, kept in the URL." />
      <ProductGrid products={products} />
    </div>
  )
}

function CollectionPage() {
  const { slug } = useParams()
  if (!slug) return <CollectionView />

  const collection = getCollection(slug)
  return collection ? <CollectionView key={collection.slug} collection={collection} /> : <NotFoundPage />
}

export default CollectionPage
