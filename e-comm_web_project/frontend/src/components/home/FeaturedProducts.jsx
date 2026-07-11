/*
 * FeaturedProducts — Displays featured products on homepage
 */

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import api from '../../api/axios'
import ProductGrid from '../product/ProductGrid'

export default function FeaturedProducts() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        const { data } = await api.get('/products/featured/')
        setProducts(data)
      } catch (err) {
        console.error('Failed to fetch featured products:', err)
      } finally {
        setLoading(false)
      }
    }
    fetchFeatured()
  }, [])

  return (
    <section className="py-16 md:py-20 px-6 md:px-16 bg-surface">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="text-center mb-10"
      >
        <span className="text-gold font-body text-xs uppercase tracking-[0.2em]">Handpicked</span>
        <h2 className="font-display text-3xl md:text-4xl text-navy mt-2">Featured Products</h2>
        <p className="font-body text-muted mt-3 max-w-md mx-auto">
          Our finest selection of handcrafted ethnic wear, curated just for you.
        </p>
      </motion.div>

      <div className="max-w-7xl mx-auto">
        <ProductGrid products={products} loading={loading} />
      </div>

      <div className="text-center mt-10">
        <Link
          to="/products"
          className="inline-block font-body text-sm text-navy border-2 border-navy px-8 py-3 rounded hover:bg-navy hover:text-white transition-colors tracking-wide"
        >
          View All Products →
        </Link>
      </div>
    </section>
  )
}
