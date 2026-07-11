/*
 * RegisterPage
 */

import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuthStore } from '../store/useAuthStore'
import PageWrapper from '../components/layout/PageWrapper'
import toast from 'react-hot-toast'

export default function RegisterPage() {
  const [form, setForm] = useState({
    username: '', email: '', password: '', first_name: '', last_name: '', phone: '',
  })
  const [loading, setLoading] = useState(false)
  const { register } = useAuthStore()
  const navigate = useNavigate()

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      await register(form)
      toast.success('Account created! Please login.')
      navigate('/login')
    } catch (err) {
      const errors = err.response?.data
      const msg = errors ? Object.values(errors).flat().join('. ') : 'Registration failed'
      toast.error(msg)
    } finally {
      setLoading(false)
    }
  }

  return (
    <PageWrapper>
      <div className="min-h-[80vh] flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <h1 className="font-display text-3xl text-navy">Create Account</h1>
            <p className="font-body text-muted text-sm mt-2">Join the Aliksha family</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="font-body text-xs text-muted uppercase tracking-wider">First Name</label>
                <input
                  type="text" name="first_name" value={form.first_name} onChange={handleChange}
                  className="w-full mt-1.5 px-4 py-3 border border-border rounded font-body text-sm focus:outline-none focus:border-teal bg-surface"
                />
              </div>
              <div>
                <label className="font-body text-xs text-muted uppercase tracking-wider">Last Name</label>
                <input
                  type="text" name="last_name" value={form.last_name} onChange={handleChange}
                  className="w-full mt-1.5 px-4 py-3 border border-border rounded font-body text-sm focus:outline-none focus:border-teal bg-surface"
                />
              </div>
            </div>
            <div>
              <label className="font-body text-xs text-muted uppercase tracking-wider">Username *</label>
              <input
                type="text" name="username" value={form.username} onChange={handleChange} required
                className="w-full mt-1.5 px-4 py-3 border border-border rounded font-body text-sm focus:outline-none focus:border-teal bg-surface"
              />
            </div>
            <div>
              <label className="font-body text-xs text-muted uppercase tracking-wider">Email *</label>
              <input
                type="email" name="email" value={form.email} onChange={handleChange} required
                className="w-full mt-1.5 px-4 py-3 border border-border rounded font-body text-sm focus:outline-none focus:border-teal bg-surface"
              />
            </div>
            <div>
              <label className="font-body text-xs text-muted uppercase tracking-wider">Phone</label>
              <input
                type="tel" name="phone" value={form.phone} onChange={handleChange}
                className="w-full mt-1.5 px-4 py-3 border border-border rounded font-body text-sm focus:outline-none focus:border-teal bg-surface"
                placeholder="+91 XXXXX XXXXX"
              />
            </div>
            <div>
              <label className="font-body text-xs text-muted uppercase tracking-wider">Password *</label>
              <input
                type="password" name="password" value={form.password} onChange={handleChange}
                required minLength={8}
                className="w-full mt-1.5 px-4 py-3 border border-border rounded font-body text-sm focus:outline-none focus:border-teal bg-surface"
              />
            </div>
            <button
              type="submit" disabled={loading}
              className="w-full py-3.5 bg-navy text-white font-body font-medium text-sm rounded hover:bg-green-deep transition-colors cursor-pointer disabled:opacity-50"
            >
              {loading ? 'Creating Account...' : 'Create Account'}
            </button>
          </form>

          <p className="text-center font-body text-sm text-muted mt-6">
            Already have an account?{' '}
            <Link to="/login" className="text-teal hover:text-teal-dark font-medium">Login</Link>
          </p>
        </div>
      </div>
    </PageWrapper>
  )
}
