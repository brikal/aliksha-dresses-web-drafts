import { MessageCircle, Package, Percent, Truck } from 'lucide-react'
import PageWrapper from '../components/layout/PageWrapper'

export default function WholesalePage() {
  return (
    <PageWrapper>
      <section className="bg-green-deep py-20 px-6 text-center">
        <h1 className="font-display text-4xl text-white">Wholesale Inquiry</h1>
        <p className="font-body text-white/60 mt-3">Partner with Aliksha for bulk orders</p>
      </section>

      <div className="max-w-4xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {[
            { icon: Percent, title: 'Wholesale Pricing', desc: 'Special pricing for bulk orders. The more you order, the better the rate.' },
            { icon: Package, title: 'Minimum Order', desc: 'Low minimum order quantities. Start with as few as 10 pieces per design.' },
            { icon: Truck, title: 'Pan-India Delivery', desc: 'We ship across India. Reliable logistics partners ensure timely delivery.' },
            { icon: MessageCircle, title: 'Direct Support', desc: 'Dedicated WhatsApp support for wholesale buyers. Quick responses guaranteed.' },
          ].map(({ icon: Icon, title, desc }) => (
            <div key={title} className="border border-border rounded-lg p-6 flex gap-4">
              <Icon size={24} className="text-teal shrink-0 mt-1" />
              <div>
                <h3 className="font-body text-sm font-semibold text-navy">{title}</h3>
                <p className="font-body text-sm text-muted mt-1">{desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center bg-off-white rounded-2xl p-10">
          <h2 className="font-display text-2xl text-navy mb-3">Interested in Wholesale?</h2>
          <p className="font-body text-muted text-sm mb-6">
            Contact us directly on WhatsApp for wholesale pricing and catalog.
          </p>
          <a href="https://wa.me/919375711330?text=Hello%20Aliksha!%20I%27m%20interested%20in%20wholesale%20pricing."
            target="_blank" rel="noreferrer"
            className="inline-flex items-center gap-2 bg-green-deep text-white font-body px-8 py-3.5 rounded text-sm hover:bg-green-deep-light transition-colors">
            <MessageCircle size={18} /> WhatsApp Us Now
          </a>
        </div>
      </div>
    </PageWrapper>
  )
}
