/*
 * Wishlist Store — Zustand
 */

import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import api from '../api/axios'

export const useWishlistStore = create(
  persist(
    (set, get) => ({
      items: [],
      ids: [], // Quick lookup array of product IDs

      fetchWishlist: async () => {
        try {
          const { data } = await api.get('/wishlist/')
          const results = data.results || data
          set({
            items: results,
            ids: results.map(item => item.product),
          })
        } catch (err) {
          // Not logged in
        }
      },

      toggle: async (productId) => {
        const { ids, items } = get()
        if (ids.includes(productId)) {
          // Remove from wishlist
          const item = items.find(i => i.product === productId)
          if (item) {
            try {
              await api.delete(`/wishlist/${item.id}/`)
              get().fetchWishlist()
            } catch (err) {
              console.error('Failed to remove from wishlist:', err)
            }
          }
        } else {
          // Add to wishlist
          try {
            await api.post('/wishlist/', { product: productId })
            get().fetchWishlist()
          } catch (err) {
            console.error('Failed to add to wishlist:', err)
          }
        }
      },

      isWishlisted: (productId) => get().ids.includes(productId),
    }),
    { name: 'aliksha-wishlist' }
  )
)
