/*
 * CartPage — Shopping cart with items, quantity controls, coupon, checkout
 */

import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Minus, Plus, Trash2, Tag } from 'lucide-react'
import { useCartStore } from '../store/useCartStore'
import { useAuthStore } from '../store/useAuthStore'
import PageWrapper from '../components/layout/PageWrapper'
import api from '../api/axios'
import toast from 'react-hot-toast'

export default function CartPage() {
  const { items, fetchCart, removeItem, updateQty, couponCode, discount, setCoupon } = useCartStore()
  const { isAuthenticated } = useAuthStore()
  const navigate = useNavigate()
  const [localCouponCode, setLocalCouponCode] = useState(couponCode || '')
  const [couponApplied, setCouponApplied] = useState(!!couponCode)

  useEffect(() => {
    if (isAuthenticated) fetchCart()
  }, [isAuthenticated])

  const subtotal = items.reduce((acc, item) => {
    const price = item.product_detail?.final_price || item.product_detail?.price || 0
    return acc + parseFloat(price) * item.quantity
  }, 0)

  const total = subtotal - discount

  const handleCoupon = async () => {
    try {
      const { data } = await api.post('/coupons/validate/', {
        code: localCouponCode,
        cart_total: subtotal,
      })
      setCoupon(localCouponCode, data.discount)
      setCouponApplied(true)
      toast.success(`Coupon applied! You save ₹${data.discount}`)
    } catch (err) {
      toast.error(err.response?.data?.error || 'Invalid coupon')
    }
  }

  if (!isAuthenticated) {
    return (
      <PageWrapper>
        <div className="text-center py-20 px-6">
          <h1 className="font-display text-2xl text-navy mb-4">Your Cart</h1>
          <p className="font-body text-muted mb-6">Please login to view your cart</p>
          <Link to="/login" className="bg-navy text-white font-body px-8 py-3 rounded text-sm">
            Login
          </Link>
        </div>
      </PageWrapper>
    )
  }

  if (items.length === 0) {
    return (
      <PageWrapper>
        <div className="text-center py-20 px-6">
          <h1 className="font-display text-2xl text-navy mb-4">Your Cart is Empty</h1>
          <p className="font-body text-muted mb-6">Explore our collection and add something you love!</p>
          <Link
            to="/products"
            className="inline-block bg-navy text-white font-body px-8 py-3 rounded text-sm hover:bg-green-deep transition-colors"
          >
            Continue Shopping
          </Link>
        </div>
      </PageWrapper>
    )
  }

  const formatPrice = (price) => parseFloat(price).toLocaleString('en-IN')

  return (
    <PageWrapper>
      <div className="max-w-4xl mx-auto px-4 md:px-8 py-8 pb-24 md:pb-8">
        <h1 className="font-display text-2xl text-navy mb-6">Shopping Cart ({items.length})</h1>

        <div className="space-y-4">
          {items.map(item => {
            const product = item.product_detail
            if (!product) return null
            return (
              <div key={item.id} className="flex gap-4 border border-border rounded-lg p-4 bg-surface">
                <Link to={`/products/${product.slug}`} className="shrink-0">
                  <img
                    src={product.primary_image || '/placeholder-product.jpg'}
                    alt={product.name}
                    className="w-20 h-24 md:w-24 md:h-32 object-cover rounded"
                  />
                </Link>
                <div className="flex-1 min-w-0">
                  <Link to={`/products/${product.slug}`}>
                    <h3 className="font-accent text-navy text-base line-clamp-2 hover:text-green-deep transition-colors">
                      {product.name}
                    </h3>
                  </Link>
                  {product.craft && (
                    <span className="text-teal font-body text-xs uppercase tracking-wider">{product.craft}</span>
                  )}
                  <p className="font-display text-navy font-semibold mt-1">
                    ₹{formatPrice(product.final_price)}
                  </p>

                  <div className="flex items-center justify-between mt-3">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => updateQty(item.id, Math.max(1, item.quantity - 1))}
                        className="w-8 h-8 rounded border border-border flex items-center justify-center hover:border-navy transition-colors cursor-pointer"
                      >
                        <Minus size={14} />
                      </button>
                      <span className="font-body text-sm w-8 text-center">{item.quantity}</span>
                      <button
                        onClick={() => updateQty(item.id, item.quantity + 1)}
                        className="w-8 h-8 rounded border border-border flex items-center justify-center hover:border-navy transition-colors cursor-pointer"
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                    <button
                      onClick={() => removeItem(item.id)}
                      className="text-muted hover:text-red-500 transition-colors cursor-pointer"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Coupon */}
        <div className="mt-6 flex gap-2">
          <div className="flex-1 relative">
            <Tag size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
            <input
              type="text"
              value={localCouponCode}
              onChange={(e) => setLocalCouponCode(e.target.value.toUpperCase())}
              placeholder="Coupon code"
              className="w-full pl-10 pr-4 py-3 border border-border rounded font-body text-sm focus:outline-none focus:border-teal"
            />
          </div>
          <button
            onClick={handleCoupon}
            disabled={!localCouponCode || couponApplied}
            className="px-6 py-3 bg-teal text-white font-body text-sm rounded hover:bg-teal-dark transition-colors cursor-pointer disabled:opacity-50"
          >
            {couponApplied ? 'Applied' : 'Apply'}
          </button>
        </div>

        {/* Summary */}
        <div className="mt-8 border-t border-border pt-6 space-y-3">
          <div className="flex justify-between font-body text-sm">
            <span className="text-muted">Subtotal</span>
            <span className="text-navy">₹{formatPrice(subtotal)}</span>
          </div>
          {discount > 0 && (
            <div className="flex justify-between font-body text-sm">
              <span className="text-green-deep">Coupon Discount</span>
              <span className="text-green-deep">-₹{formatPrice(discount)}</span>
            </div>
          )}
          <div className="flex justify-between font-body text-sm">
            <span className="text-muted">Shipping</span>
            <span className="text-green-deep">Free</span>
          </div>
          <div className="flex justify-between font-display text-lg pt-3 border-t border-border">
            <span className="text-navy">Total</span>
            <span className="text-navy font-bold">₹{formatPrice(total)}</span>
          </div>
        </div>

        <button
          onClick={() => navigate('/checkout')}
          className="w-full mt-6 py-4 bg-navy text-white font-body font-medium text-base rounded hover:bg-green-deep transition-colors cursor-pointer"
        >
          Proceed to Checkout
        </button>
      </div>
    </PageWrapper>
  )
}
