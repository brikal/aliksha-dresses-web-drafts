import { useState, useEffect } from 'react'
import { useSearchParams, useNavigate } from 'react-router-dom'
import { User, Package, Heart, LogOut, Download, Loader2 } from 'lucide-react'
import { useAuthStore } from '../store/useAuthStore'
import PageWrapper from '../components/layout/PageWrapper'
import ProductCard from '../components/product/ProductCard'
import api from '../api/axios'
import InvoiceTemplate from '../components/order/InvoiceTemplate'
import html2pdf from 'html2pdf.js'

const getStatusStep = (status) => {
  switch (status.toLowerCase()) {
    case 'pending': return 1;
    case 'confirmed':
    case 'processing': return 2;
    case 'shipped': return 3;
    case 'delivered': return 4;
    case 'cancelled': return -1;
    default: return 1;
  }
}

const renderStatusStepper = (status) => {
  const currentStep = getStatusStep(status);

  if (currentStep === -1) {
    return (
      <div className="mt-4 p-3 bg-red-50 text-red-600 rounded-lg text-xs font-body font-semibold flex items-center gap-2 border border-red-100">
        <span className="w-1.5 h-1.5 rounded-full bg-red-600 animate-ping" />
        This order has been cancelled.
      </div>
    );
  }

  const steps = [
    { label: 'Placed', step: 1 },
    { label: 'Confirmed', step: 2 },
    { label: 'Shipped', step: 3 },
    { label: 'Delivered', step: 4 }
  ];

  return (
    <div className="mt-6 mb-5 border-t border-border/40 pt-4">
      <div className="flex justify-between items-center relative px-4">
        {/* Background Connecting Line */}
        <div className="absolute left-[32px] right-[32px] top-[10px] h-[2px] bg-border/60 z-0" />
        
        {/* Active Connecting Line */}
        <div 
          className="absolute left-[32px] top-[10px] h-[2px] bg-teal z-0 transition-all duration-500 ease-out" 
          style={{ width: `${((currentStep - 1) / 3) * 100}%` }}
        />

        {steps.map((s) => {
          const isActive = currentStep >= s.step;
          return (
            <div key={s.label} className="flex flex-col items-center z-10 relative">
              {/* Circle indicator */}
              <div className={`w-5 h-5 rounded-full flex items-center justify-center border-2 font-body text-[9px] font-bold transition-all duration-300 ${
                isActive 
                  ? 'bg-teal border-teal text-white shadow-sm' 
                  : 'bg-white border-border text-muted'
              }`}>
                {s.step}
              </div>
              <span className={`text-[10px] font-body mt-1 transition-colors font-medium capitalize ${
                isActive ? 'text-teal font-semibold' : 'text-muted'
              }`}>
                {s.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function AccountPage() {
  const [searchParams] = useSearchParams()
  const [tab, setTab] = useState(searchParams.get('tab') || 'profile')
  const { user, logout, isAuthenticated } = useAuthStore()
  const navigate = useNavigate()
  const [orders, setOrders] = useState([])
  const [wishlist, setWishlist] = useState([])
  const [downloadingOrderId, setDownloadingOrderId] = useState(null)
  const [activeOrderForInvoice, setActiveOrderForInvoice] = useState(null)

  useEffect(() => {
    if (activeOrderForInvoice) {
      const generatePDF = async () => {
        try {
          const element = document.getElementById(`invoice-${activeOrderForInvoice.order_number}`)
          if (element) {
            const opt = {
              margin:       [10, 10, 10, 10],
              filename:     `Invoice_${activeOrderForInvoice.order_number}.pdf`,
              image:        { type: 'jpeg', quality: 0.98 },
              html2canvas:  { scale: 2, useCORS: true, letterRendering: true },
              jsPDF:        { unit: 'mm', format: 'a4', orientation: 'portrait' }
            }
            await html2pdf().set(opt).from(element).save()
          }
        } catch (err) {
          console.error('Error generating PDF', err)
        } finally {
          setDownloadingOrderId(null)
          setActiveOrderForInvoice(null)
        }
      }
      const timer = setTimeout(generatePDF, 150)
      return () => clearTimeout(timer)
    }
  }, [activeOrderForInvoice])

  const handleDownloadInvoice = (order) => {
    setDownloadingOrderId(order.id)
    setActiveOrderForInvoice(order)
  }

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
                  <span className={`font-body text-xs px-3 py-1 rounded-full capitalize ${
                    order.status === 'delivered' ? 'bg-green-deep/10 text-green-deep' :
                    order.status === 'cancelled' ? 'bg-red-100 text-red-600' :
                    'bg-gold/10 text-gold'
                  }`}>{order.status}</span>
                </div>
                
                {/* Visual Status Stepper */}
                {renderStatusStepper(order.status)}

                <p className="font-body text-xs text-muted mt-2">
                  {new Date(order.created_at).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}
                </p>
                <div className="flex justify-between items-center mt-4 pt-3 border-t border-border/50">
                  <button
                    onClick={() => handleDownloadInvoice(order)}
                    disabled={downloadingOrderId !== null}
                    className="flex items-center gap-1.5 font-body text-xs text-teal hover:text-teal/80 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {downloadingOrderId === order.id ? (
                      <>
                        <Loader2 size={14} className="animate-spin" /> Generating PDF...
                      </>
                    ) : (
                      <>
                        <Download size={14} /> Download Invoice
                      </>
                    )}
                  </button>
                </div>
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

      {/* Hidden container for PDF rendering */}
      <div style={{ position: 'absolute', left: '-9999px', top: '-9999px' }}>
        {activeOrderForInvoice && <InvoiceTemplate order={activeOrderForInvoice} user={user} />}
      </div>
    </PageWrapper>
  )
}
