import { useEffect, useState } from 'react'
import { useSearchParams, Link } from 'react-router-dom'
import { CheckCircle, MessageCircle, Download, Loader2 } from 'lucide-react'
import { motion } from 'framer-motion'
import PageWrapper from '../components/layout/PageWrapper'
import api from '../api/axios'
import toast from 'react-hot-toast'
import { useAuthStore } from '../store/useAuthStore'
import InvoiceTemplate from '../components/order/InvoiceTemplate'
import html2pdf from 'html2pdf.js'

const getStatusStep = (status) => {
  switch (status.toLowerCase()) {
    case 'pending': return 1;
    case 'confirmed':
    case 'processing': return 2;
    case 'shipped': return 3;
    case 'delivered': return 4;
    case 'cancelled': return -1;
    default: return 1;
  }
}

const renderStatusStepper = (status) => {
  const currentStep = getStatusStep(status);

  if (currentStep === -1) {
    return (
      <div className="mt-6 p-3 bg-red-50 text-red-600 rounded-lg text-xs font-body font-semibold flex items-center justify-center gap-2 border border-red-100">
        <span className="w-1.5 h-1.5 rounded-full bg-red-600 animate-ping" />
        This order has been cancelled.
      </div>
    );
  }

  const steps = [
    { label: 'Placed', step: 1 },
    { label: 'Confirmed', step: 2 },
    { label: 'Shipped', step: 3 },
    { label: 'Delivered', step: 4 }
  ];

  return (
    <div className="mt-6 mb-4 bg-white border border-border/80 rounded-xl p-4 shadow-sm">
      <div className="flex justify-between items-center relative px-2">
        {/* Background Connecting Line */}
        <div className="absolute left-[24px] right-[24px] top-[10px] h-[2px] bg-border/60 z-0" />
        
        {/* Active Connecting Line */}
        <div 
          className="absolute left-[24px] top-[10px] h-[2px] bg-teal z-0 transition-all duration-500 ease-out" 
          style={{ width: `${((currentStep - 1) / 3) * 100}%` }}
        />

        {steps.map((s) => {
          const isActive = currentStep >= s.step;
          return (
            <div key={s.label} className="flex flex-col items-center z-10 relative">
              {/* Circle indicator */}
              <div className={`w-5 h-5 rounded-full flex items-center justify-center border-2 font-body text-[9px] font-bold transition-all duration-300 ${
                isActive 
                  ? 'bg-teal border-teal text-white shadow-sm' 
                  : 'bg-white border-border text-muted'
              }`}>
                {s.step}
              </div>
              <span className={`text-[10px] font-body mt-1 transition-colors font-medium capitalize ${
                isActive ? 'text-teal font-semibold' : 'text-muted'
              }`}>
                {s.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function OrderSuccessPage() {
  const [searchParams] = useSearchParams()
  const orderNumber = searchParams.get('order')
  const { user } = useAuthStore()

  const [order, setOrder] = useState(null)
  const [loading, setLoading] = useState(false)
  const [downloading, setDownloading] = useState(false)

  useEffect(() => {
    if (orderNumber) {
      fetchOrderDetails()
    }
  }, [orderNumber])

  const fetchOrderDetails = async () => {
    setLoading(true)
    try {
      const { data } = await api.get(`/orders/${orderNumber}/`)
      setOrder(data)
    } catch (err) {
      console.error('Failed to fetch order details', err)
      toast.error('Failed to load order details')
    } finally {
      setLoading(false)
    }
  }

  const handleDownloadInvoice = async () => {
    if (!order) {
      toast.error('Invoice data is still loading')
      return
    }

    setDownloading(true)
    try {
      const element = document.getElementById(`invoice-${orderNumber}`)
      if (!element) {
        toast.error('Invoice template not found')
        return
      }

      const opt = {
        margin:       [10, 10, 10, 10],
        filename:     `Invoice_${orderNumber}.pdf`,
        image:        { type: 'jpeg', quality: 0.98 },
        html2canvas:  { scale: 2, useCORS: true, letterRendering: true },
        jsPDF:        { unit: 'mm', format: 'a4', orientation: 'portrait' }
      }

      await html2pdf().set(opt).from(element).save()
      toast.success('Invoice downloaded successfully!')
    } catch (err) {
      console.error('Error generating PDF', err)
      toast.error('Failed to download invoice')
    } finally {
      setDownloading(false)
    }
  }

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
          transition={{ duration: 0.5 }} className="text-center max-w-md w-full">
          <CheckCircle size={64} className="text-green-deep mx-auto mb-6" />
          <h1 className="font-display text-3xl text-navy mb-3">Order Confirmed!</h1>
          <p className="font-body text-muted mb-2">Thank you for your order.</p>
          {orderNumber && (
            <p className="font-body text-sm text-navy bg-off-white inline-block px-4 py-2 rounded mt-2">
              Order: <span className="font-bold text-teal">{orderNumber}</span>
            </p>
          )}

          {/* Visual Order Stepper */}
          {order && renderStatusStepper(order.status)}
          <div className="flex flex-col gap-3 mt-8">
            <button
              onClick={handleDownloadInvoice}
              disabled={loading || downloading}
              className="w-full py-3.5 bg-teal text-white font-body text-sm rounded flex items-center justify-center gap-2 cursor-pointer hover:bg-teal-dark transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {downloading ? (
                <>
                  <Loader2 size={18} className="animate-spin" /> Generating PDF...
                </>
              ) : (
                <>
                  <Download size={18} /> Download Invoice
                </>
              )}
            </button>
            <button onClick={handleWhatsApp}
              className="w-full py-3.5 bg-green-deep text-white font-body text-sm rounded flex items-center justify-center gap-2 cursor-pointer">
              <MessageCircle size={18} /> Share on WhatsApp
            </button>
            <Link to="/account?tab=orders" className="w-full py-3.5 border border-navy text-navy font-body text-sm rounded text-center">
              View My Orders
            </Link>
            <Link to="/products" className="font-body text-sm text-teal mt-2 inline-block">Continue Shopping →</Link>
          </div>
        </motion.div>
      </div>

      {/* Hidden Invoice Container for PDF generation */}
      <div style={{ position: 'absolute', left: '-9999px', top: '-9999px' }}>
        {order && <InvoiceTemplate order={order} user={user} />}
      </div>
    </PageWrapper>
  )
}

