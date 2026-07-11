/*
 * CraftStorySection — Brand story section showcasing artisan heritage
 */

import { motion } from 'framer-motion'

const crafts = [
  {
    id: 'ajrakh',
    name: 'Ajrakh',
    description: 'Ancient block printing technique using natural dyes, with geometric and floral patterns dating back 4,500 years.',
  },
  {
    id: 'bandhani',
    name: 'Bandhani',
    description: 'Traditional tie-dye art where thousands of tiny knots are hand-tied to create intricate dot patterns on fabric.',
  },
  {
    id: 'batik',
    name: 'Batik',
    description: 'Wax-resist dyeing technique creating unique patterns. Each piece is individually handcrafted making it one-of-a-kind.',
  },
]

export default function CraftStorySection() {
  const renderIcon = (id) => {
    switch (id) {
      case 'ajrakh':
        return (
          <svg className="w-12 h-12 mx-auto text-gold transition-transform duration-500 group-hover:rotate-6" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
            <rect x="3" y="3" width="18" height="18" rx="2" strokeDasharray="3 3" />
            <path d="M12 3L21 12L12 21L3 12Z" />
            <circle cx="12" cy="12" r="3" />
            <path d="M12 9v6M9 12h6" />
          </svg>
        )
      case 'bandhani':
        return (
          <svg className="w-12 h-12 mx-auto text-gold transition-transform duration-500 group-hover:scale-110" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="8" strokeDasharray="2 4" />
            <circle cx="12" cy="12" r="5" strokeDasharray="1 3" />
            <circle cx="12" cy="12" r="2" fill="currentColor" />
            <path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5l1.5 1.5M5 19l1.5-1.5M17.5 6.5l1.5-1.5" />
          </svg>
        )
      case 'batik':
        return (
          <svg className="w-12 h-12 mx-auto text-gold transition-transform duration-500 group-hover:-rotate-6" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
            <path d="M12 3C8 3 5 7 5 12C5 17 8 21 12 21C16 21 19 17 19 12C19 7 16 3 12 3Z" />
            <path d="M12 3v18" />
            <path d="M12 8C9 10 9 11 6 12" />
            <path d="M12 13C9 15 9 16 7 17" />
            <path d="M12 10C15 12 16 13 18 14" />
            <path d="M12 15C15 17 16 18 17 19" />
            <path d="M4 8l3 1M20 9l-2 1M3 14l4 1" strokeWidth="1" strokeDasharray="2 2" />
          </svg>
        )
      default:
        return null
    }
  }

  return (
    <section className="py-16 md:py-24 px-6 md:px-16 bg-navy text-white">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <span className="text-gold font-body text-xs uppercase tracking-[0.2em]">Our Heritage</span>
          <h2 className="font-display text-3xl md:text-5xl text-white mt-2">The Art Behind Every Thread</h2>
          <p className="font-body text-white/50 mt-4 max-w-lg mx-auto leading-relaxed">
            Every piece from Aliksha carries the legacy of centuries-old Indian craftsmanship,
            handmade in our Jetpur workshop by skilled artisans.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {crafts.map((craft, i) => (
            <motion.div
              key={craft.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="group text-center p-8 rounded-2xl border border-white/10 bg-white/[0.02] hover:border-gold/30 hover:bg-white/[0.04] hover:-translate-y-1.5 transition-all duration-500 hover:shadow-[0_12px_32px_rgba(245,158,11,0.04)]"
            >
              <div className="mb-6 flex justify-center">{renderIcon(craft.id)}</div>
              <h3 className="font-display text-xl text-gold mb-3 transition-colors group-hover:text-white">{craft.name}</h3>
              <p className="font-body text-white/60 text-sm leading-relaxed">{craft.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="grid grid-cols-3 gap-6 mt-16 text-center"
        >
          {[
            { value: '500+', label: 'Products' },
            { value: '5000+', label: 'Happy Customers' },
            { value: '6+', label: 'Years of Trust' },
          ].map(stat => (
            <div key={stat.label}>
              <div className="font-display text-3xl md:text-4xl text-gold">{stat.value}</div>
              <div className="font-body text-white/40 text-xs uppercase tracking-wider mt-1">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
