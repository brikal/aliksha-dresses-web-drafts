/*
 * CraftStorySection — Brand story section showcasing artisan heritage
 */

import { motion } from 'framer-motion'

const crafts = [
  {
    name: 'Ajrakh',
    description: 'Ancient block printing technique using natural dyes, with geometric and floral patterns dating back 4,500 years.',
    icon: '🏛️',
  },
  {
    name: 'Bandhani',
    description: 'Traditional tie-dye art where thousands of tiny knots are hand-tied to create intricate dot patterns on fabric.',
    icon: '🔮',
  },
  {
    name: 'Batik',
    description: 'Wax-resist dyeing technique creating unique patterns. Each piece is individually handcrafted making it one-of-a-kind.',
    icon: '🎨',
  },
]

export default function CraftStorySection() {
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
              transition={{ delay: i * 0.15, duration: 0.5 }}
              className="text-center p-8 rounded-2xl border border-white/10 hover:border-gold/30 transition-colors bg-white/[0.03]"
            >
              <span className="text-5xl block mb-5">{craft.icon}</span>
              <h3 className="font-display text-xl text-gold mb-3">{craft.name}</h3>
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
