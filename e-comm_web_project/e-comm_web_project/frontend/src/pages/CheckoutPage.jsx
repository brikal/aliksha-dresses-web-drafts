/*
 * CheckoutPage — Address selection + Payment (Razorpay)
 */

import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useCartStore } from '../store/useCartStore'
import { useAuthStore } from '../store/useAuthStore'
import PageWrapper from '../components/layout/PageWrapper'
import api from '../api/axios'
import toast from 'react-hot-toast'

export default function CheckoutPage() {
  const { items, clearCart, fetchCart, couponCode, discount } = useCartStore()
  const { isAuthenticated } = useAuthStore()
  const navigate = useNavigate()
  const [addresses, setAddresses] = useState([])
  const [selectedAddress, setSelectedAddress] = useState(null)
  const [loading, setLoading] = useState(false)
  const [showAddForm, setShowAddForm] = useState(false)
  const [newAddress, setNewAddress] = useState({
    label: 'Home', line1: '', line2: '', city: '', state: 'Gujarat', pincode: '',
  })

  useEffect(() => {
    if (isAuthenticated) {
      fetchCart()
      fetchAddresses()
    }
  }, [isAuthenticated])

  const fetchAddresses = async () => {
    try {
      const { data } = await api.get('/auth/addresses/')
      const results = data.results || data
      setAddresses(results)
      if (results.length > 0) {
        const defaultAddr = results.find(a => a.is_default) || results[0]
        setSelectedAddress(defaultAddr.id)
      }
    } catch (err) {
      console.error('Failed to fetch addresses:', err)
    }
  }

  const handleAddAddress = async (e) => {
    e.preventDefault()
    try {
      await api.post('/auth/addresses/', newAddress)
      await fetchAddresses()
      setShowAddForm(false)
      toast.success('Address added!')
    } catch (err) {
      toast.error('Failed to add address')
    }
  }

  const subtotal = items.reduce((acc, item) => {
    const price = item.product_detail?.final_price || item.product_detail?.price || 0
    return acc + parseFloat(price) * item.quantity
  }, 0)

  const finalTotal = subtotal - discount

  const handlePayment = async () => {
    if (!selectedAddress) {
      toast.error('Please select a delivery address')
      return
    }
    setLoading(true)
    try {
      // 1. Create order (pass coupon from Zustand store so backend calculates discount accurately)
      const { data: order } = await api.post('/orders/', {
        address_id: selectedAddress,
        coupon_code: couponCode,
      })

      // 2. Create payment
      const { data: paymentData } = await api.post('/payments/create/', {
        order_number: order.order_number,
      })

      // 3. For development, simulate payment success
      await api.post('/payments/verify/', {
        razorpay_order_id: paymentData.razorpay_order_id,
        razorpay_payment_id: `pay_dev_${Date.now()}`,
        razorpay_signature: 'dev_signature',
      })

      clearCart()
      navigate(`/checkout/success?order=${order.order_number}`)
    } catch (err) {
      toast.error(err.response?.data?.error || 'Payment failed')
    } finally {
      setLoading(false)
    }
  }

  const formatPrice = (price) => parseFloat(price).toLocaleString('en-IN')

  return (
    <PageWrapper>
      <div className="max-w-2xl mx-auto px-4 py-8 pb-24 md:pb-8">
        <h1 className="font-display text-2xl text-navy mb-6">Checkout</h1>

        {/* Address Selection */}
        <div className="mb-8">
          <h2 className="font-body text-sm uppercase tracking-wider text-muted mb-4">Delivery Address</h2>
          <div className="space-y-3">
            {addresses.map(addr => (
              <label
                key={addr.id}
                className={`block p-4 border rounded-lg cursor-pointer transition-colors ${
                  selectedAddress === addr.id
                    ? 'border-teal bg-teal/5'
                    : 'border-border hover:border-muted'
                }`}
              >
                <input
                  type="radio"
                  name="address"
                  checked={selectedAddress === addr.id}
                  onChange={() => setSelectedAddress(addr.id)}
                  className="sr-only"
                />
                <div className="flex items-center justify-between">
                  <span className="font-body text-xs uppercase tracking-wider text-teal font-medium">{addr.label}</span>
                  {selectedAddress === addr.id && (
                    <span className="text-teal text-xs font-body">✓ Selected</span>
                  )}
                </div>
                <p className="font-body text-sm text-navy mt-1">
                  {addr.line1}{addr.line2 ? `, ${addr.line2}` : ''}
                </p>
                <p className="font-body text-sm text-muted">
                  {addr.city}, {addr.state} — {addr.pincode}
                </p>
              </label>
            ))}
          </div>

          {!showAddForm ? (
            <button
              onClick={() => setShowAddForm(true)}
              className="mt-3 font-body text-sm text-teal hover:text-teal-dark cursor-pointer"
            >
              + Add new address
            </button>
          ) : (
            <form onSubmit={handleAddAddress} className="mt-4 space-y-3 border border-border rounded-lg p-4">
              <div className="grid grid-cols-2 gap-3">
                <input
                  placeholder="Label (Home/Office)"
                  value={newAddress.label}
                  onChange={(e) => setNewAddress({ ...newAddress, label: e.target.value })}
                  className="px-3 py-2.5 border border-border rounded font-body text-sm focus:outline-none focus:border-teal"
                />
                <input
                  placeholder="Pincode"
                  value={newAddress.pincode}
                  onChange={(e) => setNewAddress({ ...newAddress, pincode: e.target.value })}
                  required
                  className="px-3 py-2.5 border border-border rounded font-body text-sm focus:outline-none focus:border-teal"
                />
              </div>
              <input
                placeholder="Address Line 1"
                value={newAddress.line1}
                onChange={(e) => setNewAddress({ ...newAddress, line1: e.target.value })}
                required
                className="w-full px-3 py-2.5 border border-border rounded font-body text-sm focus:outline-none focus:border-teal"
              />
              <input
                placeholder="Address Line 2 (optional)"
                value={newAddress.line2}
                onChange={(e) => setNewAddress({ ...newAddress, line2: e.target.value })}
                className="w-full px-3 py-2.5 border border-border rounded font-body text-sm focus:outline-none focus:border-teal"
              />
              <div className="grid grid-cols-2 gap-3">
                <input
                  placeholder="City"
                  value={newAddress.city}
                  onChange={(e) => setNewAddress({ ...newAddress, city: e.target.value })}
                  required
                  className="px-3 py-2.5 border border-border rounded font-body text-sm focus:outline-none focus:border-teal"
                />
                <input
                  placeholder="State"
                  value={newAddress.state}
                  onChange={(e) => setNewAddress({ ...newAddress, state: e.target.value })}
                  required
                  className="px-3 py-2.5 border border-border rounded font-body text-sm focus:outline-none focus:border-teal"
                />
              </div>
              <div className="flex gap-2">
                <button type="submit" className="px-4 py-2.5 bg-navy text-white font-body text-sm rounded cursor-pointer">
                  Save Address
                </button>
                <button type="button" onClick={() => setShowAddForm(false)}
                  className="px-4 py-2.5 border border-border font-body text-sm rounded cursor-pointer">
                  Cancel
                </button>
              </div>
            </form>
          )}
        </div>

        {/* Order Summary */}
        <div className="border-t border-border pt-6">
          <h2 className="font-body text-sm uppercase tracking-wider text-muted mb-4">Order Summary</h2>
          {items.map(item => {
            const product = item.product_detail
            if (!product) return null
            return (
              <div key={item.id} className="flex justify-between font-body text-sm py-2">
                <span className="text-navy">{product.name} × {item.quantity}</span>
                <span className="text-navy">₹{formatPrice(parseFloat(product.final_price) * item.quantity)}</span>
              </div>
            )
          })}
          <div className="flex justify-between font-display text-lg mt-4 pt-4 border-t border-border">
            <span className="text-navy">Total</span>
            <div className="text-right">
              {discount > 0 && (
                <div className="text-green-deep text-sm font-body mb-1">
                  -₹{formatPrice(discount)} (Coupon Applied)
                </div>
              )}
              <span className="text-navy font-bold">₹{formatPrice(finalTotal)}</span>
            </div>
          </div>
        </div>

        <button
          onClick={handlePayment}
          disabled={loading || !selectedAddress}
          className="w-full mt-8 py-4 bg-teal text-white rounded font-body font-semibold text-base hover:bg-teal-dark transition-colors cursor-pointer disabled:opacity-50"
        >
          {loading ? 'Processing...' : `Pay ₹${formatPrice(finalTotal)} Securely`}
        </button>
      </div>
    </PageWrapper>
  )
}
