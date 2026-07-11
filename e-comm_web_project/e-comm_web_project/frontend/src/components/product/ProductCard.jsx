/*
 * ProductCard — Displays a single product in the grid
 *
 * Features:
 * - Lazy-loaded image with aspect-ratio 4:5 (portrait, Indian fashion standard)
 * - Wishlist heart toggle (optimistic UI)
 * - Discount badge
 * - Out of stock overlay
 * - Hover-reveal add-to-cart button
 */

import { Heart, ShoppingBag } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useCartStore } from '../../store/useCartStore'
import { useWishlistStore } from '../../store/useWishlistStore'
import { useAuthStore } from '../../store/useAuthStore'
import toast from 'react-hot-toast'

export default function ProductCard({ product }) {
  const { addItem } = useCartStore()
  const { toggle, isWishlisted } = useWishlistStore()
  const { isAuthenticated } = useAuthStore()
  const wishlisted = isWishlisted(product.id)

  const handleAddToCart = (e) => {
    e.preventDefault()
    if (!isAuthenticated) {
      toast.error('Please login to add items to cart')
      return
    }
    addItem(product.id, null, 1)
    toast.success('Added to cart!')
  }

  const handleWishlist = (e) => {
    e.preventDefault()
    if (!isAuthenticated) {
      toast.error('Please login to use wishlist')
      return
    }
    toggle(product.id)
  }

  const formatPrice = (price) => {
    return parseFloat(price).toLocaleString('en-IN')
  }

  // Use primary_image from API or placeholder
  const imageUrl = product.primary_image || '/placeholder-product.jpg'

  return (
    <div className="product-card group relative bg-surface rounded-lg overflow-hidden border border-border hover:border-teal transition-all duration-500 ease-out hover:-translate-y-[6px] hover:shadow-[0_16px_32px_rgba(0,0,0,0.1)]">
      <Link to={`/products/${product.slug}`}>
        <div className="relative aspect-[4/5] overflow-hidden bg-off-white">
          <img
            src={imageUrl}
            alt={product.name}
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[800ms] ease-out"
          />

          {/* Discount Badge */}
          {product.discount_percent > 0 && (
            <span className="absolute top-2 left-2 bg-gold text-white text-xs font-body font-semibold px-2.5 py-1 rounded">
              {product.discount_percent}% OFF
            </span>
          )}

          {/* Out of Stock Overlay */}
          {product.stock === 0 && (
            <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
              <span className="text-white font-body text-sm tracking-wide">Out of Stock</span>
            </div>
          )}
        </div>
      </Link>

      {/* Wishlist Button */}
      <button
        onClick={handleWishlist}
        className="absolute top-2 right-2 p-2 rounded-full bg-white/80 backdrop-blur-sm hover:bg-white transition-colors shadow-sm cursor-pointer"
        aria-label="Toggle wishlist"
      >
        <Heart
          size={16}
          className={`transition-colors ${wishlisted ? 'fill-red-500 text-red-500' : 'text-muted'}`}
        />
      </button>

      {/* Product Info */}
      <div className="p-3">
        {product.craft && (
          <span className="text-[11px] text-teal font-body uppercase tracking-wider font-medium">
            {product.craft}
          </span>
        )}
        <Link to={`/products/${product.slug}`}>
          <h3 className="font-accent text-navy text-[15px] leading-tight mt-1 line-clamp-2 hover:text-green-deep transition-colors">
            {product.name}
          </h3>
        </Link>
        <div className="flex items-center gap-2 mt-2">
          <span className="font-display text-navy font-semibold text-base">
            ₹{formatPrice(product.final_price)}
          </span>
          {product.discount_percent > 0 && (
            <span className="text-muted text-sm line-through">
              ₹{formatPrice(product.price)}
            </span>
          )}
        </div>

        {/* Add to Cart — hover reveal on desktop */}
        {product.stock > 0 && (
          <button
            onClick={handleAddToCart}
            className="add-to-cart-btn mt-3 w-full py-2.5 bg-navy text-white text-sm font-body rounded flex items-center justify-center gap-2 hover:bg-green-deep transition-colors cursor-pointer"
          >
            <ShoppingBag size={14} /> Add to Cart
          </button>
        )}
      </div>
    </div>
  )
}
