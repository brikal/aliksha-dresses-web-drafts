/*
 * Auth Store — Zustand
 *
 * WHAT IS ZUSTAND?
 * Zustand is a lightweight state management library for React.
 * Unlike Redux, it's simple and doesn't need boilerplate.
 *
 * WHAT IS persist()?
 * It saves the store to localStorage so state survives page refreshes.
 * This is how users stay logged in even after closing the browser.
 */

import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import api from '../api/axios'

export const useAuthStore = create(
  persist(
    (set, get) => ({
      user: null,
      token: null,
      isAuthenticated: false,

      // Login — sends credentials to Django, stores JWT tokens
      login: async (username, password) => {
        const { data } = await api.post('/auth/login/', { username, password })
        // Fetch user profile after getting token
        const profileRes = await api.get('/auth/profile/', {
          headers: { Authorization: `Bearer ${data.access}` }
        })
        set({
          user: profileRes.data,
          token: data.access,
          isAuthenticated: true,
        })
        return data
      },

      // Register — creates new account
      register: async (userData) => {
        const { data } = await api.post('/auth/register/', userData)
        return data
      },

      // Logout — clears all auth state
      logout: () => {
        set({ user: null, token: null, isAuthenticated: false })
      },

      // Update user profile
      updateUser: (user) => set({ user }),
    }),
    { name: 'aliksha-auth' }
  )
)
