import { motion, AnimatePresence } from 'framer-motion'
import { ShoppingBag, Trash2, Minus, Plus, ArrowLeft } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { usePageLoader } from '../hooks/usePageLoader'
import { SkeletonBox } from '../components/Skeleton'

export default function Cart({ onNavigate }: { onNavigate: (v: string) => void }) {
  const loaded = usePageLoader(500)
  const { items, removeFromCart, updateQuantity, subtotal, tax, deliveryFee, total } = useCart()

  if (!loaded) {
    return (
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <SkeletonBox className="h-10 w-48 mb-8" />
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-4">
              {Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="flex gap-4 bg-white rounded-xl border border-neutral-100 p-4">
                  <SkeletonBox className="w-20 h-20 shrink-0" />
                  <div className="flex-1 space-y-2">
                    <SkeletonBox className="h-5 w-2/3" />
                    <SkeletonBox className="h-4 w-20" />
                    <SkeletonBox className="h-8 w-28" />
                  </div>
                </div>
              ))}
            </div>
            <SkeletonBox className="h-64" />
          </div>
        </section>
      </motion.div>
    )
  }

  if (items.length === 0) {
    return (
      <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }}>
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center max-w-sm mx-auto">
            <div className="w-20 h-20 bg-neutral-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <ShoppingBag size={36} className="text-neutral-400" />
            </div>
            <h2 className="text-2xl font-semibold text-neutral-900 mb-2">Your cart is empty</h2>
            <p className="text-neutral-500 mb-8">Looks like you haven't added anything yet. Let's fix that!</p>
            <motion.button
              whileHover={{ y: -2 }}
              onClick={() => onNavigate('menu')}
              className="bg-primary-500 text-white px-8 py-3.5 rounded-xl font-medium text-sm hover:bg-primary-600 transition-colors inline-flex items-center gap-2 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 min-h-[44px]"
            >
              <ArrowLeft size={16} />
              Browse Menu
            </motion.button>
          </div>
        </section>
      </motion.div>
    )
  }

  return (
    <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }}>
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <h1 className="text-3xl lg:text-4xl font-semibold tracking-tight text-neutral-900 mb-8">Your Cart</h1>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            <AnimatePresence>
              {items.map(item => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="flex gap-4 bg-white rounded-xl border border-neutral-100 p-4 shadow-sm"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-20 h-20 rounded-lg object-cover shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <h3 className="font-medium text-neutral-900 truncate">{item.name}</h3>
                    <p className="text-sm font-semibold text-primary-500 mt-1">
                      ${(item.price * item.quantity).toFixed(2)}
                    </p>
                    <div className="flex items-center gap-3 mt-2">
                      <div className="flex items-center border border-neutral-200 rounded-lg">
                        <button
                          onClick={() => item.quantity > 1 ? updateQuantity(item.id, item.quantity - 1) : removeFromCart(item.id)}
                          className="p-1.5 text-neutral-500 hover:text-neutral-700 focus:outline-none focus:ring-2 focus:ring-primary-500 rounded-l-lg"
                        >
                          <Minus size={14} />
                        </button>
                        <span className="px-3 text-sm font-medium text-neutral-900 min-w-[24px] text-center">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="p-1.5 text-neutral-500 hover:text-neutral-700 focus:outline-none focus:ring-2 focus:ring-primary-500 rounded-r-lg"
                        >
                          <Plus size={14} />
                        </button>
                      </div>
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="p-1.5 text-neutral-400 hover:text-red-500 transition-colors focus:outline-none focus:ring-2 focus:ring-red-400 rounded-lg"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl border border-neutral-100 p-6 shadow-sm sticky top-24">
              <h3 className="font-semibold text-neutral-900 mb-4">Order Summary</h3>
              <div className="space-y-3 text-sm">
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
                  <span>{deliveryFee > 0 ? `$${deliveryFee.toFixed(2)}` : '$0.00'}</span>
                </div>
                <div className="border-t border-neutral-100 pt-3 flex justify-between font-semibold text-neutral-900">
                  <span>Total</span>
                  <span>${total.toFixed(2)}</span>
                </div>
              </div>
              <motion.button
                whileHover={{ y: -2 }}
                onClick={() => onNavigate('checkout')}
                className="w-full bg-primary-500 text-white py-3.5 rounded-xl font-medium text-sm hover:bg-primary-600 transition-colors mt-6 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 min-h-[44px]"
              >
                Proceed to Checkout
              </motion.button>
            </div>
          </div>
        </div>
      </section>
    </motion.div>
  )
}
