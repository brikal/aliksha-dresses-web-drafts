/*
 * ProductDetailPage — Full product view with images, variants, reviews
 */

import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { Heart, ShoppingBag, Star, Minus, Plus, Truck, Shield, RotateCcw } from 'lucide-react'
import { motion } from 'framer-motion'
import api from '../api/axios'
import { useCartStore } from '../store/useCartStore'
import { useWishlistStore } from '../store/useWishlistStore'
import { useAuthStore } from '../store/useAuthStore'
import PageWrapper from '../components/layout/PageWrapper'
import toast from 'react-hot-toast'

export default function ProductDetailPage() {
  const { slug } = useParams()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [selectedImage, setSelectedImage] = useState(0)
  const [selectedVariant, setSelectedVariant] = useState(null)
  const [quantity, setQuantity] = useState(1)
  const [reviews, setReviews] = useState([])

  const { addItem } = useCartStore()
  const { toggle, isWishlisted } = useWishlistStore()
  const { isAuthenticated } = useAuthStore()

  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true)
      try {
        const { data } = await api.get(`/products/${slug}/`)
        setProduct(data)
        // Fetch reviews
        const reviewRes = await api.get(`/reviews/${slug}/`)
        setReviews(reviewRes.data.results || reviewRes.data)
      } catch (err) {
        console.error('Failed to fetch product:', err)
      } finally {
        setLoading(false)
      }
    }
    fetchProduct()
  }, [slug])

  if (loading) {
    return (
      <PageWrapper>
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <div className="aspect-[4/5] skeleton rounded-lg" />
            <div className="space-y-4">
              <div className="h-4 skeleton rounded w-1/3" />
              <div className="h-8 skeleton rounded w-2/3" />
              <div className="h-6 skeleton rounded w-1/4" />
              <div className="h-20 skeleton rounded" />
            </div>
          </div>
        </div>
      </PageWrapper>
    )
  }

  if (!product) {
    return (
      <PageWrapper>
        <div className="text-center py-20">
          <h1 className="font-display text-2xl text-navy">Product not found</h1>
          <Link to="/products" className="font-body text-teal mt-4 inline-block">← Back to products</Link>
        </div>
      </PageWrapper>
    )
  }

  const formatPrice = (price) => parseFloat(price).toLocaleString('en-IN')
  const images = product.images || []
  const currentImage = images[selectedImage]?.image || '/placeholder-product.jpg'
  const wishlisted = isWishlisted(product.id)

  const handleAddToCart = () => {
    if (!isAuthenticated) {
      toast.error('Please login to add items to cart')
      return
    }
    addItem(product.id, selectedVariant, quantity)
    toast.success(`${product.name} added to cart!`)
  }

  return (
    <PageWrapper>
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-6 pb-24 md:pb-8">
        {/* Breadcrumb */}
        <nav className="font-body text-xs text-muted mb-6 flex items-center gap-2">
          <Link to="/" className="hover:text-navy">Home</Link>
          <span>/</span>
          <Link to="/products" className="hover:text-navy">Products</Link>
          <span>/</span>
          <span className="text-navy">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          {/* Images */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="aspect-[4/5] rounded-lg overflow-hidden bg-off-white mb-3">
              <img
                src={currentImage}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
            {images.length > 1 && (
              <div className="flex gap-2 overflow-x-auto">
                {images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedImage(i)}
                    className={`w-16 h-20 rounded overflow-hidden border-2 shrink-0 cursor-pointer transition-colors ${
                      selectedImage === i ? 'border-teal' : 'border-border'
                    }`}
                  >
                    <img src={img.image} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </motion.div>

          {/* Details */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            {product.craft && (
              <span className="text-teal font-body text-xs uppercase tracking-[0.15em] font-medium">
                {product.craft}
              </span>
            )}
            <h1 className="font-display text-2xl md:text-3xl text-navy mt-1 leading-tight">
              {product.name}
            </h1>

            {/* Rating */}
            {product.avg_rating > 0 && (
              <div className="flex items-center gap-2 mt-2">
                <div className="flex">
                  {[1,2,3,4,5].map(s => (
                    <Star
                      key={s}
                      size={14}
                      className={s <= product.avg_rating ? 'fill-gold text-gold' : 'text-border'}
                    />
                  ))}
                </div>
                <span className="font-body text-xs text-muted">
                  {product.avg_rating} ({product.review_count} reviews)
                </span>
              </div>
            )}

            {/* Price */}
            <div className="flex items-baseline gap-3 mt-4">
              <span className="font-display text-3xl text-navy font-bold">
                ₹{formatPrice(product.final_price)}
              </span>
              {product.discount_percent > 0 && (
                <>
                  <span className="text-muted text-lg line-through">₹{formatPrice(product.price)}</span>
                  <span className="bg-gold/10 text-gold text-sm font-body font-semibold px-2.5 py-1 rounded">
                    {product.discount_percent}% OFF
                  </span>
                </>
              )}
            </div>

            {/* Fabric info */}
            {product.fabric && (
              <p className="font-body text-sm text-muted mt-3">
                Fabric: <span className="text-navy font-medium">{product.fabric}</span>
              </p>
            )}

            {/* Description */}
            <p className="font-body text-sm text-navy/70 leading-relaxed mt-4">
              {product.description}
            </p>

            {/* Variants */}
            {product.variants && product.variants.length > 0 && (
              <div className="mt-6">
                <label className="font-body text-xs text-muted uppercase tracking-wider">
                  Select Variant
                </label>
                <div className="flex flex-wrap gap-2 mt-2">
                  {product.variants.map(v => (
                    <button
                      key={v.id}
                      onClick={() => setSelectedVariant(v.id)}
                      disabled={v.stock === 0}
                      className={`px-4 py-2 rounded border font-body text-sm transition-colors cursor-pointer ${
                        selectedVariant === v.id
                          ? 'border-teal bg-teal/10 text-teal'
                          : v.stock === 0
                            ? 'border-border text-muted line-through opacity-50 cursor-not-allowed'
                            : 'border-border text-navy hover:border-teal'
                      }`}
                    >
                      {v.color} {v.size && `/ ${v.size}`}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity */}
            <div className="mt-6">
              <label className="font-body text-xs text-muted uppercase tracking-wider">Quantity</label>
              <div className="flex items-center gap-3 mt-2">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-10 h-10 rounded border border-border flex items-center justify-center hover:border-navy transition-colors cursor-pointer"
                >
                  <Minus size={16} />
                </button>
                <span className="font-body text-lg w-10 text-center">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-10 h-10 rounded border border-border flex items-center justify-center hover:border-navy transition-colors cursor-pointer"
                >
                  <Plus size={16} />
                </button>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3 mt-8">
              <button
                onClick={handleAddToCart}
                disabled={product.stock === 0}
                className={`flex-1 py-3.5 rounded font-body font-medium text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer ${
                  product.stock === 0
                    ? 'bg-border text-muted cursor-not-allowed'
                    : 'bg-navy text-white hover:bg-green-deep'
                }`}
              >
                <ShoppingBag size={18} />
                {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
              </button>
              <button
                onClick={() => {
                  if (!isAuthenticated) {
                    toast.error('Please login to use wishlist')
                    return
                  }
                  toggle(product.id)
                }}
                className={`w-14 h-14 rounded border flex items-center justify-center transition-colors cursor-pointer ${
                  wishlisted ? 'border-red-300 bg-red-50' : 'border-border hover:border-navy'
                }`}
              >
                <Heart size={20} className={wishlisted ? 'fill-red-500 text-red-500' : 'text-muted'} />
              </button>
            </div>

            {/* Trust badges */}
            <div className="grid grid-cols-3 gap-4 mt-8 pt-6 border-t border-border">
              {[
                { icon: Truck, label: 'Free Shipping', sub: 'Above ₹999' },
                { icon: Shield, label: 'Genuine Craft', sub: '100% Authentic' },
                { icon: RotateCcw, label: 'Easy Returns', sub: '7-Day Return' },
              ].map(({ icon: Icon, label, sub }) => (
                <div key={label} className="text-center">
                  <Icon size={20} className="text-teal mx-auto" />
                  <p className="font-body text-xs text-navy font-medium mt-1">{label}</p>
                  <p className="font-body text-[10px] text-muted">{sub}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Reviews Section */}
        {reviews.length > 0 && (
          <section className="mt-16">
            <h2 className="font-display text-2xl text-navy mb-6">Customer Reviews</h2>
            <div className="space-y-4">
              {reviews.map(review => (
                <div key={review.id} className="border border-border rounded-lg p-5">
                  <div className="flex items-center gap-3">
                    <div className="flex">
                      {[1,2,3,4,5].map(s => (
                        <Star key={s} size={14}
                          className={s <= review.rating ? 'fill-gold text-gold' : 'text-border'} />
                      ))}
                    </div>
                    <span className="font-body text-sm font-medium text-navy">{review.username}</span>
                    <span className="font-body text-xs text-muted">
                      {new Date(review.created_at).toLocaleDateString('en-IN')}
                    </span>
                  </div>
                  {review.title && (
                    <p className="font-body text-sm font-medium text-navy mt-2">{review.title}</p>
                  )}
                  <p className="font-body text-sm text-navy/70 mt-1 leading-relaxed">{review.body}</p>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </PageWrapper>
  )
}
