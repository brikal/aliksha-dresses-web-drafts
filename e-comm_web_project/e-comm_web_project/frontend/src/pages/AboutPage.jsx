import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import PageWrapper from '../components/layout/PageWrapper'

export default function AboutPage() {
  return (
    <PageWrapper>
      <section className="bg-green-deep py-20 px-6 text-center">
        <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          className="font-display text-4xl md:text-5xl text-white">About Aliksha</motion.h1>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}
          className="font-body text-white/60 mt-4 max-w-lg mx-auto">
          Heritage craftsmanship meets modern fashion
        </motion.p>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-6">
            <h2 className="font-display text-3xl md:text-4xl text-navy">Our Heritage</h2>
            <div className="w-16 h-1 bg-teal"></div>
            <p className="font-body text-navy/70 leading-relaxed text-lg">
              ALIKSHA is a dedicated Ladies Wear Manufacturer, Supplier, and Exporter operating from
              Navagadh (Jetpur), Gujarat, India. Over the years, we have built an enviable reputation
              in the textile industry owing to our exclusiveness and stringent quality policies.
            </p>
            <p className="font-body text-navy/70 leading-relaxed text-lg">
              Our workshop in Jetpur is the heart of our craft. Here, skilled artisans practice
              centuries-old techniques — Ajrakh block printing, Bandhani tie-dye, and Batik wax-resist
              dyeing — creating sarees and dress materials that are truly one-of-a-kind.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <img src="/placeholder-product.jpg" alt="Artisan Craft 1" className="w-full h-64 object-cover rounded-xl mt-8 shadow-lg" />
            <img src="/placeholder-product.jpg" alt="Artisan Craft 2" className="w-full h-80 object-cover rounded-xl shadow-xl" />
          </div>
        </div>
      </section>

      <section className="bg-off-white py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-display text-3xl md:text-4xl text-navy">The Aliksha Difference</h2>
            <div className="w-16 h-1 bg-teal mx-auto mt-4"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {[
            { title: 'Authentic Craft', text: 'Every piece is handcrafted by skilled artisans using natural dyes and ancient methods passed down through generations in Gujarat.' },
            { title: 'Premium Quality', text: 'We source the finest cotton, silk, and modal fabrics ensuring that luxury is woven into every thread.' },
            { title: 'Global Reach', text: 'From our roots in Jetpur to the rest of the world, we proudly export Indian heritage to a global audience.' },
          ].map(item => (
            <div key={item.title} className="bg-white p-8 rounded-xl shadow-sm border border-border hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-teal/10 rounded-full flex items-center justify-center mb-6">
                <div className="w-4 h-4 bg-teal rounded-full"></div>
              </div>
              <h3 className="font-display text-xl text-navy mb-3">{item.title}</h3>
              <p className="font-body text-navy/60 leading-relaxed">{item.text}</p>
            </div>
          ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-6 text-center">
        <h2 className="font-display text-3xl text-navy mb-6">Experience the Elegance</h2>
        <Link to="/products"
          className="inline-block bg-navy text-white font-body px-10 py-4 rounded font-medium hover:bg-green-deep transition-all hover:shadow-lg">
          Explore New Collections
        </Link>
      </section>
    </PageWrapper>
  )
}
