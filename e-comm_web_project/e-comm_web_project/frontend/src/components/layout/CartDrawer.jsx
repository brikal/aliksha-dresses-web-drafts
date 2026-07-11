/*
 * CartDrawer — Elegant Sliding Cart Panel
 *
 * Slides in from right on cart icon click.
 * Reads from: item.product_detail, item.subtotal, cart.total
 */

import { useEffect, useRef } from 'react'
import { X, Minus, Plus, ShoppingBag, Trash2, ArrowRight } from 'lucide-react'
import { useCartStore } from '../../store/useCartStore'
import { useCartDrawerStore } from '../../store/useCartDrawerStore'
import { useNavigate } from 'react-router-dom'

const BACKEND_URL = import.meta.env.VITE_API_URL?.replace('/api', '') || 'http://127.0.0.1:8000'

function resolveImageUrl(url) {
  if (!url) return null
  if (url.startsWith('http')) return url
  return `${BACKEND_URL}${url}`
}

export default function CartDrawer() {
  const { isOpen, close } = useCartDrawerStore()
  const { items, removeItem, updateQty, fetchCart } = useCartStore()
  const navigate = useNavigate()
  const drawerRef = useRef(null)

  useEffect(() => {
    if (isOpen) {
      fetchCart()
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => { document.body.style.overflow = '' }
  }, [isOpen, fetchCart])

  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') close() }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [close])

  // --- KEY FIX: use product_detail & subtotal from the serializer ---
  const subtotal = items.reduce((sum, item) => {
    const itemSubtotal = parseFloat(item.subtotal) || 0
    return sum + itemSubtotal
  }, 0)

  const handleCheckout = () => { close(); navigate('/checkout') }
  const handleViewCart = () => { close(); navigate('/cart') }

  return (
    <>
      {/* Backdrop */}
      <div
        onClick={close}
        className={`fixed inset-0 z-[60] bg-black/40 backdrop-blur-sm transition-opacity duration-300 ${
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        aria-hidden="true"
      />

      {/* Drawer Panel */}
      <aside
        ref={drawerRef}
        role="dialog"
        aria-modal="true"
        aria-label="Your Bag"
        className={`
          fixed top-0 right-0 bottom-0 z-[70]
          w-full max-w-[400px]
          bg-white flex flex-col shadow-2xl
          transition-transform duration-300 ease-in-out
          ${isOpen ? 'translate-x-0' : 'translate-x-full'}
        `}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-border">
          <div className="flex items-center gap-3">
            <h2 className="font-display text-lg text-navy tracking-[0.2em] uppercase">My Bag</h2>
            {items.length > 0 && (
              <span className="bg-green-deep text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                {items.length}
              </span>
            )}
          </div>
          <button
            onClick={close}
            className="p-2 rounded-full hover:bg-off-white transition-colors text-muted hover:text-navy"
            aria-label="Close bag"
          >
            <X size={20} />
          </button>
        </div>

        {/* Items List */}
        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-5">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full gap-4 text-center">
              <div className="w-16 h-16 rounded-full bg-off-white flex items-center justify-center">
                <ShoppingBag size={28} className="text-muted" />
              </div>
              <div>
                <p className="font-display text-base text-navy">Your bag is empty</p>
                <p className="font-body text-sm text-muted mt-1">Add beautiful pieces to get started</p>
              </div>
              <button
                onClick={() => { close(); navigate('/products') }}
                className="mt-1 px-6 py-3 bg-green-deep text-white font-body text-sm tracking-wider uppercase hover:bg-green-deep-light transition-colors duration-200"
              >
                Explore Collection
              </button>
            </div>
          ) : (
            items.map((item) => {
              // The API returns product data under "product_detail"
              const p = item?.product_detail || {}
              const imgUrl = resolveImageUrl(p.primary_image)
              const price = parseFloat(p.final_price || p.price || 0)
              const itemTotal = parseFloat(item.subtotal || price * item.quantity || 0)

              return (
                <div key={item.id} className="flex gap-4 pb-5 border-b border-border last:border-none">
                  {/* Product Image */}
                  <div className="w-20 h-24 flex-shrink-0 bg-off-white overflow-hidden">
                    {imgUrl ? (
                      <img
                        src={imgUrl}
                        alt={p.name || 'Product'}
                        className="w-full h-full object-cover"
                        onError={(e) => { e.target.style.display = 'none' }}
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <ShoppingBag size={20} className="text-border" />
                      </div>
                    )}
                  </div>

                  {/* Product Info */}
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <p className="font-display text-sm text-navy leading-snug tracking-wide uppercase line-clamp-2">
                        {p.name || 'Product'}
                      </p>
                      <p className="font-body text-sm text-green-deep font-semibold mt-1">
                        ₹{itemTotal.toLocaleString('en-IN')}
                      </p>
                      {p.craft && (
                        <p className="font-body text-xs text-muted mt-0.5">{p.craft}</p>
                      )}
                    </div>

                    {/* Qty + Remove */}
                    <div className="flex items-center justify-between mt-3">
                      <div className="flex items-center border border-border">
                        <button
                          onClick={() => item.quantity <= 1 ? removeItem(item.id) : updateQty(item.id, item.quantity - 1)}
                          className="w-8 h-7 flex items-center justify-center hover:bg-off-white transition-colors"
                          aria-label="Decrease"
                        >
                          <Minus size={13} />
                        </button>
                        <span className="w-8 h-7 flex items-center justify-center font-body text-sm border-x border-border">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQty(item.id, item.quantity + 1)}
                          className="w-8 h-7 flex items-center justify-center hover:bg-off-white transition-colors"
                          aria-label="Increase"
                        >
                          <Plus size={13} />
                        </button>
                      </div>

                      <button
                        onClick={() => removeItem(item.id)}
                        className="flex items-center gap-1 text-xs font-body text-muted hover:text-red-500 transition-colors"
                      >
                        <Trash2 size={12} />
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              )
            })
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t border-border px-6 py-5 space-y-4">
            {/* Subtotal */}
            <div className="flex items-center justify-between">
              <span className="font-body text-sm text-muted uppercase tracking-wider">Subtotal</span>
              <span className="font-display text-xl text-navy font-semibold">
                ₹{subtotal.toLocaleString('en-IN')}
              </span>
            </div>

            <p className="font-body text-xs text-muted">
              Taxes and shipping calculated at checkout
            </p>

            {/* Checkout Button */}
            <button
              onClick={handleCheckout}
              className="w-full bg-navy text-white py-4 font-body text-sm tracking-[0.15em] uppercase flex items-center justify-center gap-3 hover:bg-green-deep transition-colors duration-300"
            >
              <span>Checkout</span>
              <span className="opacity-50">·</span>
              <span>₹{subtotal.toLocaleString('en-IN')}</span>
              <ArrowRight size={15} />
            </button>

            <button
              onClick={handleViewCart}
              className="w-full border border-border text-navy py-3 font-body text-sm tracking-wider uppercase hover:border-green-deep hover:text-green-deep transition-colors duration-200"
            >
              View Full Cart
            </button>
          </div>
        )}
      </aside>
    </>
  )
}
