/*
 * Cart Store — Zustand
 *
 * Manages shopping cart state. Cart is synced with the backend API
 * when the user is logged in. For guest users, cart lives in localStorage.
 */

import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import api from '../api/axios'

export const useCartStore = create(
  persist(
    (set, get) => ({
      items: [],
      count: 0,
      couponCode: '',
      discount: 0,

      // Fetch cart from backend (for logged-in users)
      fetchCart: async () => {
        try {
          const { data } = await api.get('/cart/')
          set({
            items: data.items || [],
            count: (data.items || []).length,
            total: parseFloat(data.total) || 0,
          })
        } catch (err) {
          // Not logged in or cart doesn't exist yet
        }
      },

      // Add item to cart
      addItem: async (productId, variantId = null, quantity = 1) => {
        try {
          await api.post('/cart/add/', {
            product: productId,
            variant: variantId,
            quantity,
          })
          get().fetchCart()
        } catch (err) {
          console.error('Failed to add to cart:', err)
        }
      },

      // Remove item from cart
      removeItem: async (itemId) => {
        try {
          await api.delete(`/cart/item/${itemId}/delete/`)
          get().fetchCart()
        } catch (err) {
          console.error('Failed to remove from cart:', err)
        }
      },

      // Update item quantity
      updateQty: async (itemId, quantity) => {
        try {
          await api.patch(`/cart/item/${itemId}/`, { quantity })
          get().fetchCart()
        } catch (err) {
          console.error('Failed to update quantity:', err)
        }
      },

      // Set applied coupon
      setCoupon: (code, discountAmount) => set({ couponCode: code, discount: discountAmount }),

      // Clear cart (after successful checkout)
      clearCart: () => set({ items: [], count: 0, couponCode: '', discount: 0 }),
    }),
    { name: 'aliksha-cart' }
  )
)
