import type { Product } from '../catalog/types.ts'
import ProductCard from './ProductCard.tsx'

function ProductGrid({ products }: { products: readonly Product[] }) {
  return (
    <ul className="emporium-grid">
      {products.map((product) => (
        <li key={product.slug}>
          <ProductCard product={product} />
        </li>
      ))}
    </ul>
  )
}

export default ProductGrid
