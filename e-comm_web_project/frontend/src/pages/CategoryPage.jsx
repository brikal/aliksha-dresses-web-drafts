/*
 * CategoryPage — Shows products filtered by category
 */

import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import api from '../api/axios'
import PageWrapper from '../components/layout/PageWrapper'
import ProductGrid from '../components/product/ProductGrid'

export default function CategoryPage() {
  const { slug } = useParams()
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const categoryName = slug.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase())

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true)
      try {
        const { data } = await api.get(`/products/?category=${slug}`)
        setProducts(data.results || data)
      } catch (err) {
        console.error('Failed to fetch category products:', err)
      } finally {
        setLoading(false)
      }
    }
    fetchProducts()
  }, [slug])

  return (
    <PageWrapper>
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-8 pb-24 md:pb-8">
        <nav className="font-body text-xs text-muted mb-4 flex items-center gap-2">
          <Link to="/" className="hover:text-navy">Home</Link>
          <span>/</span>
          <Link to="/products" className="hover:text-navy">Products</Link>
          <span>/</span>
          <span className="text-navy">{categoryName}</span>
        </nav>

        <h1 className="font-display text-2xl md:text-3xl text-navy mb-2">{categoryName}</h1>
        <p className="font-body text-muted text-sm mb-8">
          Explore our {categoryName.toLowerCase()} collection
        </p>

        <ProductGrid products={products} loading={loading} />
      </div>
    </PageWrapper>
  )
}
