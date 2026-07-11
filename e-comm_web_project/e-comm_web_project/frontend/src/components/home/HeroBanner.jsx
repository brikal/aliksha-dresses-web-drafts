/*
 * HeroBanner — Full-height hero section with brand message
 * Uses Framer Motion for staggered reveal animations
 */

import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

export default function HeroBanner() {
  return (
    <section className="relative min-h-[85vh] md:min-h-[90vh] bg-green-deep overflow-hidden flex items-center">
      {/* Decorative background pattern */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, rgba(255,255,255,0.3) 1px, transparent 0)`,
          backgroundSize: '32px 32px',
        }}
      />

      {/* Gradient overlay on right */}
      <div className="absolute right-0 top-0 bottom-0 w-1/2 bg-gradient-to-l from-green-deep-light/20 to-transparent hidden md:block" />

      <div className="relative z-10 px-6 md:px-16 max-w-2xl">
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.6 }}
          className="text-gold font-body text-sm uppercase tracking-[0.2em] inline-block"
        >
          Crafted with Heritage
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.7 }}
          className="font-display text-4xl md:text-6xl lg:text-7xl text-white leading-tight mt-3"
        >
          Timeless Indian<br />
          <span className="text-gold">Craftsmanship</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="font-body text-white/70 mt-5 text-base md:text-lg leading-relaxed max-w-md"
        >
          Ajrakh, Bandhani & Batik — sarees and dress materials straight from our Jetpur workshop.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.55, duration: 0.6 }}
          className="flex flex-wrap gap-4 mt-8"
        >
          <Link
            to="/products"
            className="bg-gold text-white font-body px-7 py-3.5 rounded text-sm font-medium hover:bg-gold-dark transition-colors tracking-wide"
          >
            Shop Now
          </Link>
          <Link
            to="/wholesale"
            className="border border-white/30 text-white font-body px-7 py-3.5 rounded text-sm hover:border-gold hover:text-gold transition-colors tracking-wide"
          >
            Wholesale Inquiry
          </Link>
        </motion.div>

        {/* Trust indicators */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.75, duration: 0.6 }}
          className="flex gap-8 mt-12 text-white/40 font-body text-xs uppercase tracking-wider"
        >
          <span>✦ Handcrafted</span>
          <span>✦ Since 2018</span>
          <span>✦ Pan-India Delivery</span>
        </motion.div>
      </div>
    </section>
  )
}
