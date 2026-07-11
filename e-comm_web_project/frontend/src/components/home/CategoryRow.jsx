/*
 * CategoryRow — Horizontal scroll of category cards on homepage
 */

import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

const categories = [
  { name: 'Sarees', slug: 'sarees', emoji: '🥻', color: '#E8D5C4' },
  { name: 'Bandhani', slug: 'bandhani-sarees', emoji: '🎨', color: '#D4E8D0' },
  { name: 'Cotton Suit', slug: 'cotton-printed-suit-piece', emoji: '👗', color: '#D0D8E8' },
  { name: 'Batik', slug: 'cotton-wax-batik', emoji: '🖌️', color: '#E8D0D0' },
  { name: 'Designer', slug: 'designer-work-dresses', emoji: '✨', color: '#E8E4D0' },
  { name: 'Kurtis', slug: 'ready-made-suit-pieces-kurtis', emoji: '👘', color: '#D0E8E4' },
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

      <div className="flex overflow-x-auto gap-4 md:gap-6 pb-4 md:justify-center scrollbar-hide"
           style={{ scrollbarWidth: 'none' }}>
        {categories.map((cat, i) => (
          <motion.div
            key={cat.slug}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.4 }}
          >
            <Link
              to={`/categories/${cat.slug}`}
              className="flex flex-col items-center gap-3 min-w-[100px] md:min-w-[120px] group"
            >
              <div
                className="w-20 h-20 md:w-24 md:h-24 rounded-full flex items-center justify-center text-3xl
                           group-hover:scale-110 transition-transform duration-300 shadow-sm"
                style={{ backgroundColor: cat.color }}
              >
                {cat.emoji}
              </div>
              <span className="font-body text-sm text-navy group-hover:text-teal transition-colors text-center">
                {cat.name}
              </span>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
