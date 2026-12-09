import { useRef, useState, type CSSProperties, type PointerEvent } from 'react'
import { usePrefersReducedMotion } from '../../../usePrefersReducedMotion.ts'
import type { Product } from '../../catalog/types.ts'
import { useMediaQuery } from '../../lib/motion.ts'

const ZOOM = 2.2

function ProductGallery({ product }: { product: Product }) {
  const [active, setActive] = useState(0)
  const stageRef = useRef<HTMLDivElement>(null)
  const frame = useRef(0)
  const finePointer = useMediaQuery('(hover: hover) and (pointer: fine)')
  const reducedMotion = usePrefersReducedMotion()
  const loupe = finePointer && !reducedMotion
  const image = product.images[active]

  function track(event: PointerEvent<HTMLDivElement>) {
    const stage = stageRef.current
    if (!stage) return
    const rect = stage.getBoundingClientRect()
    const x = event.clientX - rect.left
    const y = event.clientY - rect.top
    cancelAnimationFrame(frame.current)
    frame.current = requestAnimationFrame(() => {
      stage.style.setProperty('--loupe-x', `${x}px`)
      stage.style.setProperty('--loupe-y', `${y}px`)
      stage.style.setProperty('--loupe-w', `${rect.width}px`)
      stage.style.setProperty('--loupe-h', `${rect.height}px`)
    })
  }

  return (
    <div className="product-gallery">
      <div
        className={`product-gallery__stage${loupe ? ' has-loupe' : ''}`}
        ref={stageRef}
        style={{ '--loupe-zoom': ZOOM, viewTransitionName: `lot-${product.slug}` } as CSSProperties}
        onPointerMove={loupe ? track : undefined}
        onPointerEnter={loupe ? (event) => {
          track(event)
          stageRef.current?.classList.add('is-examining')
        } : undefined}
        onPointerLeave={loupe ? () => stageRef.current?.classList.remove('is-examining') : undefined}
      >
        <div className="product-gallery__plate" key={image.src}>
          <img
            src={image.src}
            srcSet={image.srcSet}
            sizes="(min-width: 56.25em) 50vw, 100vw"
            width={image.width}
            height={image.height}
            alt={image.alt}
            fetchPriority={active === 0 ? 'high' : 'auto'}
            decoding="async"
          />
        </div>
        {loupe && (
          <div className="product-gallery__loupe" aria-hidden="true">
            <div className="product-gallery__loupe-view">
              <img src={image.src} alt="" decoding="async" />
            </div>
          </div>
        )}
        <span className="product-gallery__frame" aria-hidden="true" />
        {loupe && (
          <p className="product-gallery__hint" aria-hidden="true">
            Hover to examine
          </p>
        )}
      </div>

      {product.images.length > 1 && (
        <div className="product-gallery__thumbs" role="group" aria-label="Images of this lot">
          {product.images.map((thumb, index) => (
            <button
              key={thumb.src}
              type="button"
              className="product-gallery__thumb"
              aria-pressed={index === active}
              aria-label={`Image ${index + 1} of ${product.images.length}`}
              onClick={() => setActive(index)}
            >
              <img src={thumb.smallSrc} width={thumb.width} height={thumb.height} alt="" loading="lazy" decoding="async" />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

export default ProductGallery
