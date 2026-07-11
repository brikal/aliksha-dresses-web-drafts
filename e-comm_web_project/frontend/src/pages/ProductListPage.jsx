/*
 * ProductListPage — Grid of all products with filters
 */

import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { SlidersHorizontal, X } from 'lucide-react'
import api from '../api/axios'
import PageWrapper from '../components/layout/PageWrapper'
import ProductGrid from '../components/product/ProductGrid'

export default function ProductListPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [showFilters, setShowFilters] = useState(false)

  // Filter state
  const [craft, setCraft] = useState(searchParams.get('craft') || '')
  const [minPrice, setMinPrice] = useState(searchParams.get('min_price') || '')
  const [maxPrice, setMaxPrice] = useState(searchParams.get('max_price') || '')
  const [search, setSearch] = useState(searchParams.get('search') || '')
  const [ordering, setOrdering] = useState(searchParams.get('ordering') || '-created_at')

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true)
      try {
        const params = new URLSearchParams()
        if (craft) params.set('craft', craft)
        if (minPrice) params.set('min_price', minPrice)
        if (maxPrice) params.set('max_price', maxPrice)
        if (search) params.set('search', search)
        if (ordering) params.set('ordering', ordering)

        const { data } = await api.get(`/products/?${params.toString()}`)
        setProducts(data.results || data)
      } catch (err) {
        console.error('Failed to fetch products:', err)
      } finally {
        setLoading(false)
      }
    }
    fetchProducts()
  }, [craft, minPrice, maxPrice, search, ordering])

  const clearFilters = () => {
    setCraft('')
    setMinPrice('')
    setMaxPrice('')
    setSearch('')
    setOrdering('-created_at')
  }

  const craftTypes = ['Ajrakh', 'Bandhani', 'Batik', 'Embroidery', 'Zari Work']

  return (
    <PageWrapper>
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-8 pb-24 md:pb-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="font-display text-2xl md:text-3xl text-navy">Our Products</h1>
            <p className="font-body text-muted text-sm mt-1">
              Handcrafted ethnic wear from Jetpur
            </p>
          </div>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="md:hidden flex items-center gap-2 font-body text-sm text-navy border border-border px-4 py-2 rounded cursor-pointer"
          >
            <SlidersHorizontal size={16} />
            Filters
          </button>
        </div>

        <div className="flex gap-8">
          {/* Filters — Sidebar */}
          <aside className={`
            ${showFilters ? 'fixed inset-0 z-50 bg-surface p-6 overflow-y-auto' : 'hidden'}
            md:block md:relative md:w-64 md:shrink-0
          `}>
            <div className="flex items-center justify-between mb-6 md:hidden">
              <h2 className="font-display text-xl text-navy">Filters</h2>
              <button onClick={() => setShowFilters(false)} className="cursor-pointer">
                <X size={24} />
              </button>
            </div>

            {/* Search */}
            <div className="mb-6">
              <label className="font-body text-xs text-muted uppercase tracking-wider">Search</label>
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search products..."
                className="w-full mt-2 px-3 py-2.5 border border-border rounded font-body text-sm focus:outline-none focus:border-teal"
              />
            </div>

            {/* Craft Type */}
            <div className="mb-6">
              <label className="font-body text-xs text-muted uppercase tracking-wider">Craft Type</label>
              <div className="flex flex-wrap gap-2 mt-2">
                {craftTypes.map(c => (
                  <button
                    key={c}
                    onClick={() => setCraft(craft === c ? '' : c)}
                    className={`px-3 py-1.5 rounded-full text-xs font-body transition-colors cursor-pointer ${
                      craft === c
                        ? 'bg-teal text-white'
                        : 'bg-off-white text-navy hover:bg-border'
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>

            {/* Price Range */}
            <div className="mb-6">
              <label className="font-body text-xs text-muted uppercase tracking-wider">Price Range</label>
              <div className="flex gap-2 mt-2">
                <input
                  type="number"
                  value={minPrice}
                  onChange={(e) => setMinPrice(e.target.value)}
                  placeholder="₹ Min"
                  className="w-1/2 px-3 py-2.5 border border-border rounded font-body text-sm focus:outline-none focus:border-teal"
                />
                <input
                  type="number"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(e.target.value)}
                  placeholder="₹ Max"
                  className="w-1/2 px-3 py-2.5 border border-border rounded font-body text-sm focus:outline-none focus:border-teal"
                />
              </div>
            </div>

            {/* Sort */}
            <div className="mb-6">
              <label className="font-body text-xs text-muted uppercase tracking-wider">Sort By</label>
              <select
                value={ordering}
                onChange={(e) => setOrdering(e.target.value)}
                className="w-full mt-2 px-3 py-2.5 border border-border rounded font-body text-sm focus:outline-none focus:border-teal bg-surface"
              >
                <option value="-created_at">Newest First</option>
                <option value="price">Price: Low to High</option>
                <option value="-price">Price: High to Low</option>
                <option value="name">Name: A to Z</option>
              </select>
            </div>

            {/* Clear */}
            <button
              onClick={clearFilters}
              className="w-full py-2.5 border border-border rounded font-body text-sm text-muted hover:text-navy hover:border-navy transition-colors cursor-pointer"
            >
              Clear All Filters
            </button>

            {/* Close on mobile */}
            <button
              onClick={() => setShowFilters(false)}
              className="md:hidden w-full mt-4 py-3 bg-navy text-white rounded font-body text-sm cursor-pointer"
            >
              Apply Filters
            </button>
          </aside>

          {/* Product Grid */}
          <div className="flex-1">
            <ProductGrid products={products} loading={loading} />
          </div>
        </div>
      </div>
    </PageWrapper>
  )
}
