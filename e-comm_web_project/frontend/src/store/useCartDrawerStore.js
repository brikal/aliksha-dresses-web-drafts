/*
 * CartDrawer Store — Zustand
 *
 * Simple global state to open/close the cart side drawer from anywhere
 * (e.g., the Navbar cart icon, "Add to Cart" button on product cards).
 */

import { create } from 'zustand'

export const useCartDrawerStore = create((set) => ({
  isOpen: false,
  open: () => set({ isOpen: true }),
  close: () => set({ isOpen: false }),
  toggle: () => set((state) => ({ isOpen: !state.isOpen })),
}))
