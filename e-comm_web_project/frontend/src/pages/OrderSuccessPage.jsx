import { useSearchParams, Link } from 'react-router-dom'
import { CheckCircle, MessageCircle } from 'lucide-react'
import { motion } from 'framer-motion'
import PageWrapper from '../components/layout/PageWrapper'
import api from '../api/axios'
import toast from 'react-hot-toast'

export default function OrderSuccessPage() {
  const [searchParams] = useSearchParams()
  const orderNumber = searchParams.get('order')

  const handleWhatsApp = async () => {
    try {
      const { data } = await api.post('/orders/whatsapp/', { order_number: orderNumber })
      window.open(data.whatsapp_url, '_blank')
    } catch (err) {
      toast.error('Failed to generate WhatsApp message')
    }
  }

  return (
    <PageWrapper>
      <div className="min-h-[80vh] flex items-center justify-center px-6 py-12">
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }} className="text-center max-w-md">
          <CheckCircle size={64} className="text-green-deep mx-auto mb-6" />
          <h1 className="font-display text-3xl text-navy mb-3">Order Confirmed!</h1>
          <p className="font-body text-muted mb-2">Thank you for your order.</p>
          {orderNumber && (
            <p className="font-body text-sm text-navy bg-off-white inline-block px-4 py-2 rounded mt-2">
              Order: <span className="font-bold text-teal">{orderNumber}</span>
            </p>
          )}
          <div className="flex flex-col gap-3 mt-8">
            <button onClick={handleWhatsApp}
              className="w-full py-3.5 bg-green-deep text-white font-body text-sm rounded flex items-center justify-center gap-2 cursor-pointer">
              <MessageCircle size={18} /> Share on WhatsApp
            </button>
            <Link to="/account" className="w-full py-3.5 border border-navy text-navy font-body text-sm rounded text-center">
              View My Orders
            </Link>
            <Link to="/products" className="font-body text-sm text-teal">Continue Shopping →</Link>
          </div>
        </motion.div>
      </div>
    </PageWrapper>
  )
}
