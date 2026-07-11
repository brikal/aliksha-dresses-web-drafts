/*
 * LoginPage
 */

import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuthStore } from '../store/useAuthStore'
import PageWrapper from '../components/layout/PageWrapper'
import toast from 'react-hot-toast'

export default function LoginPage() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const { login } = useAuthStore()
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      await login(username, password)
      toast.success('Welcome back!')
      navigate('/')
    } catch (err) {
      toast.error(err.response?.data?.detail || 'Invalid credentials')
    } finally {
      setLoading(false)
    }
  }

  return (
    <PageWrapper>
      <div className="min-h-[80vh] flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <h1 className="font-display text-3xl text-navy">Welcome Back</h1>
            <p className="font-body text-muted text-sm mt-2">Login to your Aliksha account</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="font-body text-xs text-muted uppercase tracking-wider">Username</label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
                className="w-full mt-1.5 px-4 py-3 border border-border rounded font-body text-sm focus:outline-none focus:border-teal bg-surface"
                placeholder="Enter your username"
              />
            </div>
            <div>
              <label className="font-body text-xs text-muted uppercase tracking-wider">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full mt-1.5 px-4 py-3 border border-border rounded font-body text-sm focus:outline-none focus:border-teal bg-surface"
                placeholder="Enter your password"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 bg-navy text-white font-body font-medium text-sm rounded hover:bg-green-deep transition-colors cursor-pointer disabled:opacity-50"
            >
              {loading ? 'Logging in...' : 'Login'}
            </button>
          </form>

          <p className="text-center font-body text-sm text-muted mt-6">
            Don't have an account?{' '}
            <Link to="/register" className="text-teal hover:text-teal-dark font-medium">
              Register
            </Link>
          </p>
        </div>
      </div>
    </PageWrapper>
  )
}
