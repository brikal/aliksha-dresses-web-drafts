import { useState, useEffect } from 'react'
import { useSearchParams, useNavigate } from 'react-router-dom'
import { User, Package, Heart, LogOut } from 'lucide-react'
import { useAuthStore } from '../store/useAuthStore'
import PageWrapper from '../components/layout/PageWrapper'
import ProductCard from '../components/product/ProductCard'
import api from '../api/axios'

export default function AccountPage() {
  const [searchParams] = useSearchParams()
  const [tab, setTab] = useState(searchParams.get('tab') || 'profile')
  const { user, logout, isAuthenticated } = useAuthStore()
  const navigate = useNavigate()
  const [orders, setOrders] = useState([])
  const [wishlist, setWishlist] = useState([])

  useEffect(() => {
    if (!isAuthenticated) { navigate('/login'); return }
    if (tab === 'orders') fetchOrders()
    if (tab === 'wishlist') fetchWishlist()
  }, [tab, isAuthenticated])

  const fetchOrders = async () => {
    try {
      const { data } = await api.get('/orders/')
      setOrders(data.results || data)
    } catch (err) { console.error(err) }
  }

  const fetchWishlist = async () => {
    try {
      const { data } = await api.get('/wishlist/')
      setWishlist(data.results || data)
    } catch (err) { console.error(err) }
  }

  const handleLogout = () => { logout(); navigate('/') }

  const tabs = [
    { key: 'profile', label: 'Profile', icon: User },
    { key: 'orders', label: 'Orders', icon: Package },
    { key: 'wishlist', label: 'Wishlist', icon: Heart },
  ]

  return (
    <PageWrapper>
      <div className="max-w-4xl mx-auto px-4 md:px-8 py-8 pb-24 md:pb-8">
        <h1 className="font-display text-2xl text-navy mb-6">My Account</h1>
        <div className="flex gap-4 mb-8 border-b border-border">
          {tabs.map(({ key, label, icon: Icon }) => (
            <button key={key} onClick={() => setTab(key)}
              className={`flex items-center gap-2 pb-3 font-body text-sm cursor-pointer border-b-2 transition-colors ${
                tab === key ? 'border-teal text-teal' : 'border-transparent text-muted hover:text-navy'
              }`}>
              <Icon size={16} /> {label}
            </button>
          ))}
        </div>

        {tab === 'profile' && user && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div><label className="font-body text-xs text-muted uppercase tracking-wider">Name</label>
                <p className="font-body text-navy mt-1">{user.first_name} {user.last_name}</p></div>
              <div><label className="font-body text-xs text-muted uppercase tracking-wider">Email</label>
                <p className="font-body text-navy mt-1">{user.email}</p></div>
              <div><label className="font-body text-xs text-muted uppercase tracking-wider">Phone</label>
                <p className="font-body text-navy mt-1">{user.phone || '—'}</p></div>
              <div><label className="font-body text-xs text-muted uppercase tracking-wider">Member Since</label>
                <p className="font-body text-navy mt-1">{new Date(user.date_joined).toLocaleDateString('en-IN')}</p></div>
            </div>
            <button onClick={handleLogout}
              className="mt-8 flex items-center gap-2 font-body text-sm text-red-500 hover:text-red-700 cursor-pointer">
              <LogOut size={16} /> Logout
            </button>
          </div>
        )}

        {tab === 'orders' && (
          <div className="space-y-4">
            {orders.length === 0 ? (
              <p className="font-body text-muted text-center py-10">No orders yet</p>
            ) : orders.map(order => (
              <div key={order.id} className="border border-border rounded-lg p-5">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="font-body text-xs text-muted">#{order.order_number}</p>
                    <p className="font-display text-lg text-navy font-semibold mt-1">₹{parseFloat(order.total).toLocaleString('en-IN')}</p>
                  </div>
                  <span className={`font-body text-xs px-3 py-1 rounded-full ${
                    order.status === 'delivered' ? 'bg-green-deep/10 text-green-deep' :
                    order.status === 'cancelled' ? 'bg-red-100 text-red-600' :
                    'bg-gold/10 text-gold'
                  }`}>{order.status}</span>
                </div>
                <p className="font-body text-xs text-muted mt-2">
                  {new Date(order.created_at).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}
                </p>
              </div>
            ))}
          </div>
        )}

        {tab === 'wishlist' && (
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-x-4 gap-y-8 md:gap-x-8 md:gap-y-12">
            {wishlist.length === 0 ? (
              <p className="col-span-full font-body text-muted text-center py-10">Your wishlist is empty</p>
            ) : wishlist.map(item => (
              <ProductCard key={item.id} product={item.product_detail} />
            ))}
          </div>
        )}
      </div>
    </PageWrapper>
  )
}
