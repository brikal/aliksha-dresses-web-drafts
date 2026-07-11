/*
 * ProductGrid — Responsive grid layout for product cards
 */

import ProductCard from './ProductCard'
import SkeletonCard from '../ui/SkeletonCard'

export default function ProductGrid({ products, loading, columns = 4 }) {
  if (loading) {
    return (
      <div className={`grid grid-cols-2 md:grid-cols-3 lg:grid-cols-${columns} gap-4 md:gap-6`}>
        {Array.from({ length: 8 }).map((_, i) => (
          <SkeletonCard key={i} />
        ))}
      </div>
    )
  }

  if (!products || products.length === 0) {
    return (
      <div className="text-center py-20">
        <p className="font-body text-muted text-lg">No products found</p>
        <p className="font-body text-muted/60 text-sm mt-2">Try adjusting your filters</p>
      </div>
    )
  }

  return (
    <div className={`grid grid-cols-2 md:grid-cols-3 lg:grid-cols-${columns} gap-4 md:gap-6`}>
      {products.map(product => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  )
}
