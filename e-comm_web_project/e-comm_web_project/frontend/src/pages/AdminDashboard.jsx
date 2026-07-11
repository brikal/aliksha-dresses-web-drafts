import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { LineChart, Line, AreaChart, Area, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer } from 'recharts'
import { ArrowDownToLine, TrendingUp, Users, ShoppingBag, DollarSign, AlertTriangle, LayoutDashboard, PackageSearch, ListOrdered } from 'lucide-react'
import api from '../api/axios'
import { useAuthStore } from '../store/useAuthStore'
import toast from 'react-hot-toast'

export default function AdminDashboard() {
  const { user, token } = useAuthStore()
  const navigate = useNavigate()
  
  const [activeTab, setActiveTab] = useState('overview')
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  
  // Products Management State
  const [products, setProducts] = useState([])
  const [loadingProducts, setLoadingProducts] = useState(false)
  const [productFilter, setProductFilter] = useState('all') // 'all', 'low_stock', 'out_of_stock', 'hidden'
  const [productSearch, setProductSearch] = useState('')
  const [chartMetric, setChartMetric] = useState('revenue') // 'revenue', 'orders'
  const [chartType, setChartType] = useState('area') // 'area', 'line'
  const [restockingIds, setRestockingIds] = useState([])

  useEffect(() => {
    if (!user || !user.is_staff) {
      navigate('/')
      return
    }

    const fetchAnalytics = async () => {
      try {
        const response = await api.get('/analytics/dashboard/', {
          headers: { Authorization: `Bearer ${token}` }
        })
        setData(response.data)
      } catch (err) {
        console.error('Failed to load analytics', err)
      } finally {
        setLoading(false)
      }
    }
    fetchAnalytics()
  }, [user, navigate, token])

  useEffect(() => {
    if (activeTab === 'products' && products.length === 0) {
      setLoadingProducts(true)
      api.get('/products/')
        .then(res => setProducts(res.data.results || res.data))
        .catch(err => console.error(err))
        .finally(() => setLoadingProducts(false))
    }
  }, [activeTab, products.length])

  // --- Orders Actions ---
  const handleStatusChange = async (orderNumber, newStatus) => {
    try {
      await api.patch(`/orders/${orderNumber}/status/`, { status: newStatus }, {
        headers: { Authorization: `Bearer ${token}` }
      })
      toast.success(`Order ${orderNumber} updated to ${newStatus}`)
      
      setData(prev => ({
        ...prev,
        recent_orders: prev.recent_orders.map(o => 
          o.order_number === orderNumber ? { ...o, status: newStatus } : o
        )
      }))
    } catch (err) {
      toast.error('Failed to update status')
    }
  }

  const handleExport = () => {
    fetch('http://localhost:8000/api/orders/export/', {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(res => res.blob())
      .then(blob => {
        const url = window.URL.createObjectURL(blob)
        const a = document.createElement('a')
        a.href = url
        a.download = 'aliksha_orders.csv'
        document.body.appendChild(a)
        a.click()
        a.remove()
      })
      .catch(err => console.error('Export failed', err))
  }

  // --- Inventory Actions ---
  const handleProductUpdate = async (productId, field, value) => {
    // Optimistic UI update for numbers (it's already handled by onChange for inputs, but necessary for toggles)
    if (field === 'is_active') {
      setProducts(prev => prev.map(p => p.id === productId ? { ...p, [field]: value } : p))
    }

    try {
      const res = await api.patch(`/analytics/products/${productId}/`, { [field]: value }, {
        headers: { Authorization: `Bearer ${token}` }
      })
      // Sync exact response
      setProducts(prev => prev.map(p => p.id === productId ? { ...p, ...res.data.product } : p))
      if (field === 'is_active') toast.success(value ? 'Product published' : 'Product hidden')
    } catch (err) {
      toast.error('Failed to update inventory')
    }
  }

  const handleRestock = async (productId) => {
    try {
      setRestockingIds(prev => [...prev, productId])
      await api.post(`/analytics/products/${productId}/restock/`, {}, {
        headers: { Authorization: `Bearer ${token}` }
      })
      toast.success('Restock dispatched to artisans!')
      setTimeout(() => setRestockingIds(prev => prev.filter(id => id !== productId)), 2500)
    } catch (err) {
      toast.error('Failed to dispatch restock request')
      setRestockingIds(prev => prev.filter(id => id !== productId))
    }
  }

  if (loading || !data) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-off-white">
        <div className="w-8 h-8 border-2 border-teal border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  const tabs = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'products', label: 'Products', icon: PackageSearch },
    { id: 'orders', label: 'Orders', icon: ListOrdered },
  ]

  const filteredProducts = products.filter(p => {
    // 1. Search filter
    if (productSearch) {
      const q = productSearch.toLowerCase();
      const matchName = p.name.toLowerCase().includes(q);
      const matchCraft = p.craft && p.craft.toLowerCase().includes(q);
      const matchCat = p.category_name && p.category_name.toLowerCase().includes(q);
      if (!matchName && !matchCraft && !matchCat) return false;
    }
    // 2. Tab status filter
    if (productFilter === 'low_stock') return p.stock > 0 && p.stock <= 5;
    if (productFilter === 'out_of_stock') return p.stock === 0;
    if (productFilter === 'hidden') return p.is_active === false;
    return true; // 'all'
  });

  return (
    <div className="bg-off-white min-h-screen py-10 px-6 font-body">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="font-display text-4xl text-navy font-bold">Admin Portal</h1>
          <p className="text-muted mt-1">Manage your business operations</p>
        </div>

        {/* Top Tab Navigation */}
        <div className="flex gap-4 mb-8 border-b border-border overflow-x-auto">
          {tabs.map(t => {
            const Icon = t.icon
            return (
              <button 
                key={t.id}
                onClick={() => setActiveTab(t.id)}
                className={`flex items-center gap-2 pb-3 px-2 font-medium transition-colors border-b-2 whitespace-nowrap cursor-pointer ${
                  activeTab === t.id 
                    ? 'border-teal text-teal' 
                    : 'border-transparent text-muted hover:text-navy hover:border-navy/30'
                }`}
              >
                <Icon size={18} /> {t.label}
              </button>
            )
          })}
        </div>

        {/* =========================================
            TAB CONTENT: OVERVIEW
            ========================================= */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <StatCard title="Total Revenue" value={`₹${data.overview.total_revenue.toLocaleString()}`} icon={<DollarSign className="w-6 h-6 text-green-deep" />} bg="bg-[#e6f4f1]" />
              <StatCard title="Total Orders" value={data.overview.total_orders} icon={<ShoppingBag className="w-6 h-6 text-navy" />} bg="bg-[#eef2f6]" />
              <StatCard title="Total Customers" value={data.overview.total_customers} icon={<Users className="w-6 h-6 text-gold-dark" />} bg="bg-[#fff8e6]" />
              <StatCard title="Avg Order Value" value={`₹${data.overview.average_order_value.toLocaleString()}`} icon={<TrendingUp className="w-6 h-6 text-teal" />} bg="bg-[#e6f7f4]" />
            </div>

            {/* Charts Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 bg-surface p-6 rounded-2xl border border-border shadow-sm">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
                  <div>
                    <h2 className="text-lg font-semibold text-navy">Sales & Analytics Trend</h2>
                    <p className="text-xs text-muted">Weekly overview of business growth</p>
                  </div>
                  
                  {/* Dynamic Switches */}
                  <div className="flex flex-wrap gap-2 items-center">
                    {/* Metric Select */}
                    <div className="flex bg-off-white p-1 rounded-lg border border-border text-xs">
                      <button 
                        onClick={() => setChartMetric('revenue')}
                        className={`px-3 py-1.5 rounded-md font-semibold transition-all cursor-pointer ${chartMetric === 'revenue' ? 'bg-white text-teal shadow-sm' : 'text-muted hover:text-navy'}`}
                      >
                        Revenue
                      </button>
                      <button 
                        onClick={() => setChartMetric('orders')}
                        className={`px-3 py-1.5 rounded-md font-semibold transition-all cursor-pointer ${chartMetric === 'orders' ? 'bg-white text-teal shadow-sm' : 'text-muted hover:text-navy'}`}
                      >
                        Orders
                      </button>
                    </div>

                    {/* Chart Type Select */}
                    <div className="flex bg-off-white p-1 rounded-lg border border-border text-xs">
                      <button 
                        onClick={() => setChartType('area')}
                        className={`px-3 py-1.5 rounded-md font-semibold transition-all cursor-pointer ${chartType === 'area' ? 'bg-white text-teal shadow-sm' : 'text-muted hover:text-navy'}`}
                      >
                        Area
                      </button>
                      <button 
                        onClick={() => setChartType('line')}
                        className={`px-3 py-1.5 rounded-md font-semibold transition-all cursor-pointer ${chartType === 'line' ? 'bg-white text-teal shadow-sm' : 'text-muted hover:text-navy'}`}
                      >
                        Line
                      </button>
                    </div>
                  </div>
                </div>

                <div className="h-[300px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    {chartType === 'area' ? (
                      <AreaChart data={data.sales_trend}>
                        <defs>
                          <linearGradient id="colorMetric" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor={chartMetric === 'revenue' ? '#E11D48' : '#312E81'} stopOpacity={0.2}/>
                            <stop offset="95%" stopColor={chartMetric === 'revenue' ? '#E11D48' : '#312E81'} stopOpacity={0}/>
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#EDF2F7" />
                        <XAxis dataKey="date" tick={{fontSize: 12, fill: '#A0AEC0'}} axisLine={false} tickLine={false} />
                        <YAxis tick={{fontSize: 12, fill: '#A0AEC0'}} axisLine={false} tickLine={false} tickFormatter={(val) => chartMetric === 'revenue' ? `₹${val}` : val} />
                        <RechartsTooltip contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}} formatter={(value) => [chartMetric === 'revenue' ? `₹${value}` : value, chartMetric === 'revenue' ? 'Revenue' : 'Orders']} />
                        <Area type="monotone" dataKey={chartMetric} stroke={chartMetric === 'revenue' ? '#E11D48' : '#312E81'} strokeWidth={3} fillOpacity={1} fill="url(#colorMetric)" dot={{r: 3, fill: chartMetric === 'revenue' ? '#E11D48' : '#312E81', strokeWidth: 1.5, stroke: '#fff'}} />
                      </AreaChart>
                    ) : (
                      <LineChart data={data.sales_trend}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#EDF2F7" />
                        <XAxis dataKey="date" tick={{fontSize: 12, fill: '#A0AEC0'}} axisLine={false} tickLine={false} />
                        <YAxis tick={{fontSize: 12, fill: '#A0AEC0'}} axisLine={false} tickLine={false} tickFormatter={(val) => chartMetric === 'revenue' ? `₹${val}` : val} />
                        <RechartsTooltip contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}} formatter={(value) => [chartMetric === 'revenue' ? `₹${value}` : value, chartMetric === 'revenue' ? 'Revenue' : 'Orders']} />
                        <Line type="monotone" dataKey={chartMetric} stroke={chartMetric === 'revenue' ? '#E11D48' : '#312E81'} strokeWidth={3} dot={{r: 4, fill: chartMetric === 'revenue' ? '#E11D48' : '#312E81', strokeWidth: 2, stroke: '#fff'}} activeDot={{r: 6}} />
                      </LineChart>
                    )}
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Order Status Share Pie Chart */}
              <div className="bg-surface p-6 rounded-2xl border border-border shadow-sm flex flex-col justify-between">
                <div>
                  <h2 className="text-lg font-semibold text-navy mb-1">Fulfillment Distribution</h2>
                  <p className="text-xs text-muted mb-4">Breakdown of orders in the database</p>
                </div>
                <div className="h-[200px] w-full flex items-center justify-center relative">
                  {data.status_breakdown && data.status_breakdown.length > 0 ? (
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={data.status_breakdown}
                          dataKey="count"
                          nameKey="status"
                          cx="50%"
                          cy="50%"
                          innerRadius={55}
                          outerRadius={75}
                          paddingAngle={3}
                        >
                          {data.status_breakdown.map((entry, index) => (
                            <Cell 
                              key={`cell-${index}`} 
                              fill={
                                entry.status === 'delivered' ? '#10B981' :
                                entry.status === 'shipped' ? '#3B82F6' :
                                entry.status === 'processing' ? '#8B5CF6' :
                                entry.status === 'cancelled' ? '#EF4444' :
                                entry.status === 'confirmed' ? '#F59E0B' :
                                '#6B7280'
                              } 
                            />
                          ))}
                        </Pie>
                        <RechartsTooltip formatter={(value) => [value, 'Orders']} />
                      </PieChart>
                    </ResponsiveContainer>
                  ) : (
                    <p className="text-xs text-muted">No order data available</p>
                  )}
                </div>
                
                {/* Custom list description */}
                <div className="flex flex-wrap gap-x-4 gap-y-1.5 mt-4 text-xs font-semibold justify-center">
                  {data.status_breakdown?.map((entry, idx) => (
                    <div key={idx} className="flex items-center gap-1 capitalize">
                      <span 
                        className="w-2 h-2 rounded-full shrink-0" 
                        style={{
                          backgroundColor: 
                            entry.status === 'delivered' ? '#10B981' :
                            entry.status === 'shipped' ? '#3B82F6' :
                            entry.status === 'processing' ? '#8B5CF6' :
                            entry.status === 'cancelled' ? '#EF4444' :
                            entry.status === 'confirmed' ? '#F59E0B' :
                            '#6B7280'
                        }}
                      />
                      <span className="text-navy/80">{entry.status}:</span>
                      <span className="text-muted font-normal">{entry.count}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Low Stock Alerts */}
            <div className="mt-6">
              <div className="bg-surface p-6 rounded-2xl border border-red-200 shadow-sm border-t-4 border-t-red-500">
                <div className="flex items-center gap-2 mb-6">
                  <AlertTriangle className="text-red-500 w-5 h-5" />
                  <h2 className="text-lg font-semibold text-red-600">Low Stock Alerts</h2>
                </div>
                <div className="space-y-3">
                  {data.low_stock_alerts?.map((p, idx) => (
                    <div key={idx} className="flex items-center justify-between p-3 bg-red-50 rounded-lg">
                      <p className="font-medium text-navy text-sm line-clamp-1 mr-2">{p.name}</p>
                      <span className="bg-red-500 text-white px-2 py-0.5 rounded text-xs font-bold whitespace-nowrap">
                        {p.stock} left
                      </span>
                    </div>
                  ))}
                  {(!data.low_stock_alerts || data.low_stock_alerts.length === 0) && (
                    <p className="text-muted text-sm text-center py-4">Inventory healthy. No low stock items.</p>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* =========================================
            TAB CONTENT: PRODUCTS
            ========================================= */}
        {activeTab === 'products' && (
          <div className="bg-surface rounded-2xl border border-border shadow-sm overflow-hidden">
            <div className="p-6 border-b border-border flex flex-col md:flex-row md:justify-between md:items-center gap-4">
              <div className="flex flex-col sm:flex-row gap-4 sm:items-center flex-1">
                <h2 className="text-lg font-semibold text-navy whitespace-nowrap">Live Inventory</h2>
                <input
                  type="text"
                  placeholder="Search inventory..."
                  value={productSearch}
                  onChange={(e) => setProductSearch(e.target.value)}
                  className="w-full sm:max-w-xs px-3 py-1.5 border border-border rounded-lg text-sm outline-none focus:ring-2 focus:ring-teal bg-off-white/50"
                />
              </div>
              
              {/* Filters */}
              <div className="flex bg-off-white p-1 rounded-lg border border-border self-start">
                {['all', 'low_stock', 'out_of_stock', 'hidden'].map(f => (
                  <button
                    key={f}
                    onClick={() => setProductFilter(f)}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors capitalize cursor-pointer ${
                      productFilter === f ? 'bg-white shadow-sm text-teal text-opacity-100 font-bold' : 'text-muted hover:text-navy'
                    }`}
                  >
                    {f.replace('_', ' ')}
                  </button>
                ))}
              </div>
            </div>

            {loadingProducts ? (
              <div className="p-10 text-center"><div className="w-6 h-6 border-2 border-teal border-t-transparent rounded-full animate-spin mx-auto" /></div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead className="bg-off-white text-muted text-xs uppercase tracking-wider border-b border-border">
                    <tr>
                      <th className="px-6 py-4 font-medium">Product</th>
                      <th className="px-6 py-4 font-medium">Discount</th>
                      <th className="px-6 py-4 font-medium">Final Price</th>
                      <th className="px-6 py-4 font-medium">Live Stock</th>
                      <th className="px-6 py-4 font-medium">Visible</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {filteredProducts.map((p) => (
                      <tr key={p.id} className={`hover:bg-off-white transition-colors ${!p.is_active ? 'opacity-60' : ''}`}>
                        
                        <td className="px-6 py-4 flex items-center gap-3">
                          <img src={p.primary_image || '/placeholder-product.jpg'} alt="" className="w-10 h-10 rounded object-cover" />
                          <div>
                            <span className="text-navy font-medium line-clamp-1">{p.name} {p.stock === 0 && <span className="text-red-500 font-bold ml-1 text-xs">(OOS)</span>}</span>
                            <span className="text-xs text-muted leading-tight block">{p.category_name} &bull; {p.craft}</span>
                          </div>
                        </td>

                        <td className="px-6 py-4">
                          <div className="flex items-center gap-1">
                            <input 
                              type="number" min="0" max="100"
                              value={p.discount_percent !== undefined ? p.discount_percent : 0} 
                              onChange={(e) => setProducts(prev => prev.map(prod => prod.id === p.id ? { ...prod, discount_percent: e.target.value } : prod))}
                              onBlur={(e) => handleProductUpdate(p.id, 'discount_percent', e.target.value)}
                              className="w-12 px-1 py-1 border border-border rounded text-sm text-center focus:border-teal outline-none"
                            />
                            <span className="text-muted text-xs">%</span>
                          </div>
                        </td>

                        <td className="px-6 py-4 font-semibold text-navy">
                          ₹{parseFloat(p.final_price).toLocaleString()}
                        </td>

                        <td className="px-6 py-4">
                          <div className="flex flex-col items-start min-w-[80px]">
                            <input 
                              type="number" min="0"
                              value={p.stock !== undefined ? p.stock : 0} 
                              onChange={(e) => setProducts(prev => prev.map(prod => prod.id === p.id ? { ...prod, stock: e.target.value } : prod))}
                              onBlur={(e) => handleProductUpdate(p.id, 'stock', e.target.value)}
                              className={`w-16 px-2 py-1 border rounded text-sm text-center outline-none focus:ring-2 focus:ring-teal bg-white ${
                                p.stock === 0 ? 'border-red-300 text-red-600 font-bold' : 
                                p.stock <= 5 ? 'border-yellow-300 text-yellow-700 font-bold' : 'border-border'
                              }`}
                            />
                            {/* Restock Automation */}
                            {p.stock <= 5 && (
                              <button 
                                onClick={() => handleRestock(p.id)}
                                disabled={restockingIds.includes(p.id)}
                                className="mt-2 text-[9px] font-bold uppercase tracking-wider bg-navy text-white px-2 py-0.5 rounded shadow-sm hover:bg-teal transition-colors disabled:opacity-50"
                              >
                                {restockingIds.includes(p.id) ? 'Sent ✓' : 'Request Restock'}
                              </button>
                            )}
                          </div>
                        </td>

                        <td className="px-6 py-4">
                          <button
                            onClick={() => handleProductUpdate(p.id, 'is_active', !p.is_active)}
                            className={`relative inline-flex h-5 w-9 shrink-0 items-center justify-center rounded-full transition-colors cursor-pointer ${p.is_active ? 'bg-teal' : 'bg-gray-300'}`}
                          >
                            <span className={`inline-block h-3 w-3 transform rounded-full bg-white transition-transform ${p.is_active ? 'translate-x-2' : '-translate-x-2'}`} />
                          </button>
                        </td>

                      </tr>
                    ))}
                  </tbody>
                </table>
                {filteredProducts.length === 0 && (
                  <div className="p-12 text-center text-muted">No products match this filter.</div>
                )}
              </div>
            )}
          </div>
        )}

        {/* =========================================
            TAB CONTENT: ORDERS
            ========================================= */}
        {activeTab === 'orders' && (
          <div className="bg-surface rounded-2xl border border-border shadow-sm overflow-hidden">
            <div className="p-6 border-b border-border flex justify-between items-center bg-off-white/50">
              <h2 className="text-lg font-semibold text-navy">Order Fulfillment</h2>
              <button onClick={handleExport} className="text-sm font-medium bg-white border border-border text-navy px-4 py-2 rounded shadow-sm hover:border-navy transition-colors cursor-pointer flex items-center gap-2">
                <ArrowDownToLine size={16} /> Export CSV
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-off-white text-muted text-sm border-b border-border">
                  <tr>
                    <th className="px-6 py-4 font-medium">Order ID</th>
                    <th className="px-6 py-4 font-medium">Customer</th>
                    <th className="px-6 py-4 font-medium">Total</th>
                    <th className="px-6 py-4 font-medium">Actionable Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {data.recent_orders.map((o, idx) => (
                    <tr key={idx} className="hover:bg-off-white transition-colors">
                      <td className="px-6 py-4 text-navy font-medium">#{o.order_number.slice(-6).toUpperCase()}</td>
                      <td className="px-6 py-4 text-navy text-sm">
                        {o.customer}
                        <div className="text-xs text-muted mt-0.5">{o.date}</div>
                      </td>
                      <td className="px-6 py-4 font-semibold text-navy">₹{o.total.toLocaleString()}</td>
                      <td className="px-6 py-4">
                        <select 
                          value={o.status}
                          onChange={(e) => handleStatusChange(o.order_number, e.target.value)}
                          className={`text-xs font-semibold rounded-md border-0 px-3 py-2 shadow-sm focus:ring-2 focus:ring-teal cursor-pointer ${
                            o.status === 'delivered' ? 'bg-green-100 text-green-800' :
                            o.status === 'shipped' ? 'bg-blue-100 text-blue-800' :
                            o.status === 'cancelled' ? 'bg-red-100 text-red-800' :
                            o.status === 'processing' ? 'bg-purple-100 text-purple-800' :
                            'bg-yellow-100 text-yellow-800'
                          }`}
                        >
                          <option value="pending">PENDING</option>
                          <option value="confirmed">CONFIRMED</option>
                          <option value="processing">PROCESSING</option>
                          <option value="shipped">SHIPPED</option>
                          <option value="delivered">DELIVERED</option>
                          <option value="cancelled">CANCELLED</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {data.recent_orders.length === 0 && (
                <div className="p-8 text-center text-muted">No orders found.</div>
              )}
            </div>
          </div>
        )}

      </div>
    </div>
  )
}

function StatCard({ title, value, icon, bg }) {
  return (
    <div className="bg-surface p-6 rounded-2xl border border-border shadow-sm flex items-center gap-5">
      <div className={`w-14 h-14 rounded-full flex items-center justify-center flex-shrink-0 ${bg}`}>
        {icon}
      </div>
      <div>
        <p className="text-muted text-sm font-medium mb-1">{title}</p>
        <p className="text-navy text-2xl font-bold font-display">{value}</p>
      </div>
    </div>
  )
}
