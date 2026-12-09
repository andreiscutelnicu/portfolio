import { useRef } from 'react'
import { useParams, useSearchParams } from 'react-router'
import { grandHall } from '../catalog/collections.ts'
import { getCollection, getProductsInCollection, sortProducts, toSortKey } from '../catalog/queries.ts'
import type { Collection } from '../catalog/types.ts'
import { useDocumentTitle } from '../lib/hooks.ts'
import { useReveal } from '../lib/motion.ts'
import CollectionHero from './collection/CollectionHero.tsx'
import HousePromise from './collection/HousePromise.tsx'
import LotGrid from './collection/LotGrid.tsx'
import OnwardRooms from './collection/OnwardRooms.tsx'
import RefineBar from './collection/RefineBar.tsx'
import NotFoundPage from './NotFoundPage.tsx'
import './collection/collection.css'

function CollectionView({ collection }: { collection?: Collection }) {
  const rootRef = useRef<HTMLDivElement>(null)
  const [searchParams] = useSearchParams()
  const title = collection?.name ?? 'All artefacts'
  useDocumentTitle(title)
  useReveal(rootRef)

  const sort = toSortKey(searchParams.get('sort'))
  const products = sortProducts(getProductsInCollection(collection?.slug), sort)

  return (
    <div className="collection emporium-container" ref={rootRef}>
      <CollectionHero
        title={title}
        summary={collection?.summary ?? 'Every artefact currently held by the house, from every room.'}
        room={collection?.room ?? grandHall}
        roomKey={collection?.slug ?? 'all'}
        products={products}
      />
      <section className="collection-register" aria-labelledby="collection-register-title">
        <h2 className="visually-hidden" id="collection-register-title">
          {collection ? `Lots in ${collection.room.name}` : 'Every lot in the register'}
        </h2>
        <RefineBar sort={sort} />
        <LotGrid products={products} sort={sort} />
      </section>
      <HousePromise />
      <OnwardRooms current={collection?.slug} />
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
