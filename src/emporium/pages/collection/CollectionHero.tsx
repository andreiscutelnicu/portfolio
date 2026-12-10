import type { CSSProperties } from 'react'
import type { Product, Room } from '../../catalog/types.ts'
import { formatPrice } from '../../lib/format.ts'

interface CollectionHeroProps {
  title: string
  summary: string
  room: Room
  roomKey: string
  products: readonly Product[]
}

function CollectionHero({ title, summary, room, roomKey, products }: CollectionHeroProps) {
  const prices = products.map((product) => product.price)
  const count = `${products.length} ${products.length === 1 ? 'lot' : 'lots'}`

  return (
    <header className="collection-hero">
      <div className="collection-hero__copy">
        <p className="emporium-label collection-hero__eyebrow">
          <span aria-hidden="true">{room.numeral}</span>
          <span className="collection-hero__eyebrow-rule" aria-hidden="true" />
          {room.name}
        </p>
        <h1 className="collection-hero__title">{title}</h1>
        <p className="collection-hero__lede">{summary}</p>
        <dl className="collection-hero__facts">
          <div>
            <dt>Held</dt>
            <dd>{count}</dd>
          </div>
          {prices.length > 0 && (
            <div>
              <dt>{prices.length > 1 ? 'From' : 'Price'}</dt>
              <dd>{formatPrice(Math.min(...prices))}</dd>
            </div>
          )}
          <div>
            <dt>Kept in</dt>
            <dd>{room.wing}</dd>
          </div>
        </dl>
      </div>
      <figure className="collection-hero__plate">
        <div
          className="collection-hero__window"
          style={{ viewTransitionName: `room-${roomKey}`, viewTransitionClass: 'room' } as CSSProperties}
        >
          <img
            src={room.image.src}
            srcSet={room.image.srcSet}
            sizes="(min-width: 56.25em) 36vw, 100vw"
            width={room.image.width}
            height={room.image.height}
            alt=""
            fetchPriority="high"
            decoding="async"
            style={{ objectPosition: room.focus }}
          />
        </div>
        <figcaption className="collection-hero__caption">
          {room.name} <span aria-hidden="true">·</span> {room.wing}
        </figcaption>
      </figure>
    </header>
  )
}

export default CollectionHero
