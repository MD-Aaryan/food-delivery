import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowLeft } from 'lucide-react'
import { useCart } from '../context/CartContext'
import StripePayment from '../components/StripePayment'
import { usePageLoader } from '../hooks/usePageLoader'
import { SkeletonBox } from '../components/Skeleton'

export default function Checkout({
  onNavigate,
  onOrderPlaced,
}: {
  onNavigate: (v: string) => void
  onOrderPlaced: () => void
}) {
  const loaded = usePageLoader(500)
  const { items, subtotal, tax, deliveryFee, total, clearCart } = useCart()
  const [form, setForm] = useState({ name: '', address: '', phone: '' })
  const [deliveryError, setDeliveryError] = useState('')

  if (!loaded) {
    return (
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <SkeletonBox className="h-10 w-48 mb-8" />
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-5">
              <SkeletonBox className="h-12 w-full" />
              <SkeletonBox className="h-12 w-full" />
              <SkeletonBox className="h-24 w-full" />
            </div>
            <div className="space-y-6">
              <SkeletonBox className="h-64" />
              <SkeletonBox className="h-56" />
            </div>
          </div>
        </section>
      </motion.div>
    )
  }

  if (items.length === 0) {
    onNavigate('cart')
    return null
  }

  const handlePaymentSuccess = () => {
    if (!form.name || !form.address || !form.phone) {
      setDeliveryError('Please fill in all delivery details first')
      return
    }
    clearCart()
    onOrderPlaced()
  }

  return (
    <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }}>
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <button
          onClick={() => onNavigate('cart')}
          className="flex items-center gap-2 text-sm text-neutral-500 hover:text-neutral-900 mb-6 transition-colors"
        >
          <ArrowLeft size={16} />
          Back to Cart
        </button>

        <h1 className="text-3xl lg:text-4xl font-semibold tracking-tight text-neutral-900 mb-8">Checkout</h1>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-xl border border-neutral-100 p-6 shadow-sm">
              <h2 className="font-semibold text-neutral-900 mb-6">Delivery Details</h2>
              <div className="space-y-5">
                {deliveryError && (
                  <p className="text-sm text-red-500">{deliveryError}</p>
                )}
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-neutral-700 mb-1.5">
                    Full Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={e => { setForm({ ...form, name: e.target.value }); setDeliveryError('') }}
                    className="w-full px-4 py-3 rounded-xl bg-neutral-50 border border-neutral-200 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-neutral-700 mb-1.5">
                    Phone Number
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    required
                    value={form.phone}
                    onChange={e => { setForm({ ...form, phone: e.target.value }); setDeliveryError('') }}
                    className="w-full px-4 py-3 rounded-xl bg-neutral-50 border border-neutral-200 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    placeholder="+1 (555) 123-4567"
                  />
                </div>
                <div>
                  <label htmlFor="address" className="block text-sm font-medium text-neutral-700 mb-1.5">
                    Delivery Address
                  </label>
                  <textarea
                    id="address"
                    required
                    rows={3}
                    value={form.address}
                    onChange={e => { setForm({ ...form, address: e.target.value }); setDeliveryError('') }}
                    className="w-full px-4 py-3 rounded-xl bg-neutral-50 border border-neutral-200 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none"
                    placeholder="123 Main St, Apt 4B, New York, NY 10001"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-1 space-y-6">
            <div className="bg-white rounded-xl border border-neutral-100 p-6 shadow-sm sticky top-24">
              <h3 className="font-semibold text-neutral-900 mb-4">Order Summary</h3>
              <div className="space-y-3 mb-4">
                {items.map(item => (
                  <div key={item.id} className="flex justify-between text-sm">
                    <span className="text-neutral-600 truncate pr-2">
                      {item.quantity}x {item.name}
                    </span>
                    <span className="text-neutral-900 font-medium shrink-0">
                      ${(item.price * item.quantity).toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>
              <div className="border-t border-neutral-100 pt-3 space-y-2 text-sm">
                <div className="flex justify-between text-neutral-600">
                  <span>Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-neutral-600">
                  <span>Tax (8%)</span>
                  <span>${tax.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-neutral-600">
                  <span>Delivery Fee</span>
                  <span>${deliveryFee.toFixed(2)}</span>
                </div>
                <div className="border-t border-neutral-100 pt-2 flex justify-between font-semibold text-neutral-900">
                  <span>Total</span>
                  <span>${total.toFixed(2)}</span>
                </div>
              </div>
            </div>

            <StripePayment total={total} onSuccess={handlePaymentSuccess} />
          </div>
        </div>
      </section>
    </motion.div>
  )
}
