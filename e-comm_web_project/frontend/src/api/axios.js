/*
 * Axios API Instance
 *
 * WHY AXIOS?
 * Axios is an HTTP client library. We create a single instance
 * with our API base URL and JWT token interceptor.
 * This way, every API call automatically includes authentication.
 *
 * INTERCEPTOR PATTERN:
 * - Request interceptor: adds JWT token to every request
 * - Response interceptor: handles 401 (unauthorized) by logging out
 */

import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
})

// Request Interceptor — attach JWT token
api.interceptors.request.use((config) => {
  const authData = localStorage.getItem('aliksha-auth')
  if (authData) {
    try {
      const { state } = JSON.parse(authData)
      if (state?.token) {
        config.headers.Authorization = `Bearer ${state.token}`
      }
    } catch (e) {
      // Invalid auth data
    }
  }
  return config
})

// Response Interceptor — handle auth errors
api.interceptors.response.use(
  (res) => res,
  async (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem('aliksha-auth')
      // Only redirect if not already on login page
      if (!window.location.pathname.includes('/login')) {
        window.location.href = '/login'
      }
    }
    return Promise.reject(err)
  }
)

export default api
