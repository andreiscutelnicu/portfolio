import type { ProductImage as ProductImageData } from '../catalog/types.ts'

interface ProductImageProps {
  image: ProductImageData
  sizes: string
  priority?: boolean
}

function ProductImage({ image, sizes, priority = false }: ProductImageProps) {
  return (
    <div className="emporium-plate">
      <img
        src={image.src}
        srcSet={image.srcSet}
        sizes={sizes}
        width={image.width}
        height={image.height}
        alt={image.alt}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : 'auto'}
        decoding="async"
      />
    </div>
  )
}

export default ProductImage
