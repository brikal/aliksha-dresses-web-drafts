/*
 * CategoryRow — Horizontal scroll of category cards on homepage
 */

import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

const categories = [
  { name: 'Sarees', slug: 'sarees', emoji: '🥻', gradientClass: 'bg-gradient-to-br from-[#FDA4AF] via-[#E11D48] to-[#9F1239]' },
  { name: 'Bandhani', slug: 'bandhani-sarees', emoji: '🎨', gradientClass: 'bg-gradient-to-br from-[#EEF2FF] via-[#4338CA] to-[#1E1B4B]' },
  { name: 'Cotton Suit', slug: 'cotton-printed-suit-piece', emoji: '👗', gradientClass: 'bg-gradient-to-br from-[#FDE68A] via-[#F59E0B] to-[#B45309]' },
  { name: 'Batik', slug: 'cotton-wax-batik', emoji: '🖌️', gradientClass: 'bg-gradient-to-br from-[#A7F3D0] via-[#047857] to-[#064E3B]' },
  { name: 'Designer', slug: 'designer-work-dresses', emoji: '✨', gradientClass: 'bg-gradient-to-br from-[#F5D0FE] via-[#BE123C] to-[#4C0519]' },
  { name: 'Kurtis', slug: 'ready-made-suit-pieces-kurtis', emoji: '👘', gradientClass: 'bg-gradient-to-br from-[#CFFAFE] via-[#0E7490] to-[#164E63]' },
]

export default function CategoryRow() {
  return (
    <section className="py-16 md:py-20 px-6 md:px-16 bg-off-white">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="text-center mb-10"
      >
        <span className="text-teal font-body text-xs uppercase tracking-[0.2em]">Browse</span>
        <h2 className="font-display text-3xl md:text-4xl text-navy mt-2">Our Collections</h2>
      </motion.div>

      <div className="flex overflow-x-auto gap-6 md:gap-8 pb-4 md:justify-center scrollbar-hide"
           style={{ scrollbarWidth: 'none' }}>
        {categories.map((cat, i) => (
          <motion.div
            key={cat.slug}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08, duration: 0.4 }}
          >
            <Link
              to={`/categories/${cat.slug}`}
              className="flex flex-col items-center gap-3.5 min-w-[100px] md:min-w-[120px] group cursor-pointer"
            >
              <div className="w-20 h-20 md:w-24 md:h-24 rounded-full flex items-center justify-center relative overflow-hidden group-hover:scale-105 transition-all duration-500 shadow-md group-hover:shadow-xl border border-white/20">
                {/* Dynamic Gradient */}
                <div className={`absolute inset-0 ${cat.gradientClass} transition-transform duration-700 group-hover:rotate-12 group-hover:scale-110`} />
                
                {/* Glassmorphic emoji lens */}
                <div className="w-11 h-11 md:w-13 md:h-13 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center z-10 transition-transform duration-500 group-hover:scale-[0.95] shadow-inner">
                  <span className="text-xl md:text-2xl drop-shadow-[0_2px_4px_rgba(0,0,0,0.15)]">
                    {cat.emoji}
                  </span>
                </div>
              </div>
              
              <span className="font-body text-sm text-navy/80 font-medium group-hover:text-teal transition-colors text-center">
                {cat.name}
              </span>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
