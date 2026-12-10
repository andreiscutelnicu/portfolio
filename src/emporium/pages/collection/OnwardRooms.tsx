import { useRef, type CSSProperties } from 'react'
import { Link } from 'react-router'
import { paths } from '../../app/paths.ts'
import { collections } from '../../catalog/collections.ts'
import { getProductsInCollection } from '../../catalog/queries.ts'
import type { Collection, CollectionSlug } from '../../catalog/types.ts'
import { revealDelay } from '../../lib/motion.ts'

function OnwardRoom({ collection, index }: { collection: Collection; index: number }) {
  const image = useRef<HTMLImageElement>(null)
  const count = getProductsInCollection(collection.slug).length

  return (
    <li data-reveal="lift" style={revealDelay(index * 0.08)}>
      <Link
        className="collection-room"
        to={paths.collection(collection.slug)}
        viewTransition
        onClick={() => image.current?.style.setProperty('view-transition-name', `room-${collection.slug}`)}
      >
        <img
          ref={image}
          className="collection-room__image"
          src={collection.room.image.src}
          srcSet={collection.room.image.srcSet}
          sizes="(min-width: 56.25em) 25vw, 50vw"
          width={collection.room.image.width}
          height={collection.room.image.height}
          alt=""
          loading="lazy"
          decoding="async"
          style={
            {
              objectPosition: collection.room.focus,
              viewTransitionClass: 'room',
            } as CSSProperties
          }
        />
        <span className="collection-room__frame" aria-hidden="true" />
        <span className="collection-room__copy">
          <span className="collection-room__numeral" aria-hidden="true">
            {collection.room.numeral}
          </span>
          <span className="collection-room__name">{collection.name}</span>
          <span className="collection-room__meta">
            {collection.room.name} · {count} {count === 1 ? 'lot' : 'lots'}
          </span>
        </span>
      </Link>
    </li>
  )
}

function OnwardRooms({ current }: { current?: CollectionSlug }) {
  const onward = collections.filter((collection) => collection.slug !== current)

  return (
    <section className="collection-onward" aria-labelledby="collection-onward-title">
      <header className="collection-onward__head">
        <p className="emporium-label">{current ? 'Elsewhere in the house' : 'The rooms'}</p>
        <h2 className="collection-onward__title" id="collection-onward-title">
          Continue through the house.
        </h2>
      </header>
      <ul className={`collection-onward__list collection-onward__list--${onward.length}`}>
        {onward.map((collection, index) => (
          <OnwardRoom key={collection.slug} collection={collection} index={index} />
        ))}
      </ul>
    </section>
  )
}

export default OnwardRooms
