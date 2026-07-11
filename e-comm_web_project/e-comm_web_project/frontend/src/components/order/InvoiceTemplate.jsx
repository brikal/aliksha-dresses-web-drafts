import React from 'react'

export default function InvoiceTemplate({ order, user }) {
  if (!order) return null

  // Formatting date
  const orderDate = order.created_at
    ? new Date(order.created_at).toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      })
    : ''

  const address = order.address || {}

  return (
    <div
      id={`invoice-${order.order_number}`}
      className="p-8 bg-white text-navy font-body max-w-[800px] border border-border"
      style={{ boxSizing: 'border-box' }}
    >
      {/* Brand Header */}
      <div className="flex justify-between items-start border-b-2 border-green-deep pb-6 mb-8">
        <div>
          <h1 className="font-display text-3xl font-bold text-green-deep tracking-wide">
            ALIKSHA
          </h1>
          <p className="text-xs text-muted mt-1">Luxury Ethnic Fashion</p>
          <p className="text-xs text-muted">support@aliksha.com | +91 93757 11330</p>
        </div>
        <div className="text-right">
          <h2 className="font-display text-xl font-semibold text-navy uppercase tracking-wider">
            INVOICE
          </h2>
          <p className="text-sm font-semibold text-teal mt-1">#{order.order_number}</p>
          <p className="text-xs text-muted mt-1">Date: {orderDate}</p>
          <span className={`inline-block text-[10px] uppercase font-bold px-2 py-0.5 rounded-full mt-2 ${
            order.status === 'delivered' || order.status === 'confirmed' || order.status === 'processing' || order.status === 'shipped'
              ? 'bg-green-100 text-green-800'
              : order.status === 'cancelled'
              ? 'bg-red-100 text-red-800'
              : 'bg-yellow-100 text-yellow-800'
          }`}>
            Payment Status: {order.status === 'pending' ? 'Pending' : 'Paid'}
          </span>
        </div>
      </div>

      {/* Bill To & Ship To Details */}
      <div className="grid grid-cols-2 gap-8 mb-8 text-xs">
        <div>
          <h3 className="font-semibold text-green-deep uppercase tracking-wider mb-2">
            Billed To
          </h3>
          {user ? (
            <>
              <p className="font-bold text-navy">{user.first_name} {user.last_name}</p>
              <p className="text-muted">{user.email}</p>
              {user.phone && <p className="text-muted">Ph: {user.phone}</p>}
            </>
          ) : (
            <p className="text-muted">Customer Account</p>
          )}
        </div>
        <div>
          <h3 className="font-semibold text-green-deep uppercase tracking-wider mb-2">
            Shipping Address
          </h3>
          <p className="font-bold text-navy">{address.label || 'Home'}</p>
          <p className="text-muted">{address.line1}</p>
          {address.line2 && <p className="text-muted">{address.line2}</p>}
          <p className="text-muted">
            {address.city}, {address.state} - {address.pincode}
          </p>
        </div>
      </div>

      {/* Items Table */}
      <table className="w-full text-left border-collapse text-xs mb-8">
        <thead>
          <tr className="border-b border-border bg-off-white text-green-deep font-semibold uppercase tracking-wider">
            <th className="py-3 px-2">Item Details</th>
            <th className="py-3 px-2 text-right">Price</th>
            <th className="py-3 px-2 text-center">Qty</th>
            <th className="py-3 px-2 text-right">Subtotal</th>
          </tr>
        </thead>
        <tbody>
          {order.items && order.items.map((item, index) => (
            <tr key={item.id || index} className="border-b border-border">
              <td className="py-4 px-2 font-accent text-sm font-semibold text-navy">
                {item.product_name}
              </td>
              <td className="py-4 px-2 text-right text-muted">
                ₹{parseFloat(item.price).toLocaleString('en-IN', { minimumFractionDigits: 2 })}
              </td>
              <td className="py-4 px-2 text-center text-navy font-semibold">
                {item.quantity}
              </td>
              <td className="py-4 px-2 text-right font-semibold text-navy">
                ₹{(parseFloat(item.price) * item.quantity).toLocaleString('en-IN', { minimumFractionDigits: 2 })}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Price Summary */}
      <div className="flex justify-end text-xs">
        <div className="w-1/2 space-y-2.5">
          <div className="flex justify-between text-muted">
            <span>Subtotal</span>
            <span>₹{parseFloat(order.subtotal).toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
          </div>
          {parseFloat(order.discount) > 0 && (
            <div className="flex justify-between text-gold font-semibold">
              <span>Discount {order.coupon_code ? `(${order.coupon_code})` : ''}</span>
              <span>- ₹{parseFloat(order.discount).toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
            </div>
          )}
          <div className="flex justify-between border-t border-border pt-3 text-sm font-bold text-navy">
            <span>Total Paid</span>
            <span className="text-green-deep text-base">
              ₹{parseFloat(order.total).toLocaleString('en-IN', { minimumFractionDigits: 2 })}
            </span>
          </div>
        </div>
      </div>

      {/* Thank you and footer */}
      <div className="border-t border-border mt-12 pt-6 text-center text-[10px] text-muted space-y-1">
        <p className="font-accent text-sm italic text-green-deep">Thank you for shopping with Aliksha!</p>
        <p>This is a computer-generated invoice and requires no signature.</p>
        <p>© {new Date().getFullYear()} Aliksha. All rights reserved.</p>
      </div>
    </div>
  )
}
