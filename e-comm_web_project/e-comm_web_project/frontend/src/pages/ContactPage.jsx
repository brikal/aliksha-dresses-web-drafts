import { useState } from 'react'
import { MapPin, Mail, Phone, MessageCircle } from 'lucide-react'
import PageWrapper from '../components/layout/PageWrapper'
import api from '../api/axios'
import toast from 'react-hot-toast'

export default function ContactPage() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' })
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      await api.post('/leads/contact/', formData)
      toast.success('Message sent! We will contact you soon.')
      setFormData({ name: '', email: '', subject: '', message: '' })
    } catch (err) {
      toast.error('Failed to send message. Please try again.')
    } finally {
      setLoading(false)
    }
  }
  return (
    <PageWrapper>
      <section className="bg-green-deep py-20 px-6 text-center">
        <h1 className="font-display text-4xl text-white">Contact Us</h1>
        <p className="font-body text-white/60 mt-3">We'd love to hear from you</p>
      </section>

      <div className="max-w-4xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-2 gap-12">
        <div>
          <h2 className="font-display text-2xl text-navy mb-6">Get in Touch</h2>
          <div className="space-y-5">
            <div className="flex items-start gap-4">
              <MapPin size={20} className="text-teal mt-1 shrink-0" />
              <div>
                <p className="font-body text-sm font-medium text-navy">Address</p>
                <p className="font-body text-sm text-muted mt-1">
                  Near Navagadh Railway Station, Near Radha Krishna Transport,
                  Navagadh Main Road, Navagadh (Jetpur), Dist. Rajkot, Gujarat — 360370
                </p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Mail size={20} className="text-teal shrink-0" />
              <div>
                <p className="font-body text-sm font-medium text-navy">Email</p>
                <a href="mailto:alikshadresses@gmail.com" className="font-body text-sm text-teal">alikshadresses@gmail.com</a>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Phone size={20} className="text-teal shrink-0" />
              <div>
                <p className="font-body text-sm font-medium text-navy">Phone</p>
                <a href="tel:+919375711330" className="font-body text-sm text-teal">+91 93757 11330</a>
              </div>
            </div>
            <a href="https://wa.me/919375711330" target="_blank" rel="noreferrer"
              className="inline-flex items-center gap-2 bg-green-deep text-white font-body text-sm px-6 py-3 rounded mt-4 hover:bg-green-deep-light transition-colors">
              <MessageCircle size={18} /> Chat on WhatsApp
            </a>
          </div>
        </div>

        <div>
          <h2 className="font-display text-2xl text-navy mb-6">Send a Message</h2>
          <form className="space-y-4" onSubmit={handleSubmit}>
            <input 
              placeholder="Your Name" required
              value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})}
              className="w-full px-4 py-3 border border-border rounded font-body text-sm focus:outline-none focus:border-teal" 
            />
            <input 
              type="email" placeholder="Your Email" required
              value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})}
              className="w-full px-4 py-3 border border-border rounded font-body text-sm focus:outline-none focus:border-teal" 
            />
            <input 
              placeholder="Subject" required
              value={formData.subject} onChange={(e) => setFormData({...formData, subject: e.target.value})}
              className="w-full px-4 py-3 border border-border rounded font-body text-sm focus:outline-none focus:border-teal" 
            />
            <textarea 
              rows={5} placeholder="Your Message" required
              value={formData.message} onChange={(e) => setFormData({...formData, message: e.target.value})}
              className="w-full px-4 py-3 border border-border rounded font-body text-sm focus:outline-none focus:border-teal resize-none" 
            />
            <button 
              disabled={loading}
              className="w-full py-3 bg-navy text-white font-body text-sm rounded hover:bg-green-deep transition-colors cursor-pointer disabled:opacity-50"
            >
              {loading ? 'Sending...' : 'Send Message'}
            </button>
          </form>
        </div>
      </div>
    </PageWrapper>
  )
}
