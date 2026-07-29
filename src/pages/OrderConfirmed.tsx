import { motion } from 'framer-motion'
import { CheckCircle, Package } from 'lucide-react'
import { usePageLoader } from '../hooks/usePageLoader'
import { SkeletonBox } from '../components/Skeleton'

function randomOrderId() {
  return 'QB-' + Math.random().toString(36).substring(2, 8).toUpperCase()
}

export default function OrderConfirmed({ onNavigate }: { onNavigate: (v: string) => void }) {
  const loaded = usePageLoader(500)
  const orderId = randomOrderId()

  if (!loaded) {
    return (
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        <section className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
          <SkeletonBox className="w-20 h-20 rounded-full mx-auto mb-6" />
          <SkeletonBox className="h-10 w-64 mx-auto mb-3" />
          <SkeletonBox className="h-5 w-80 mx-auto mb-8" />
          <SkeletonBox className="h-32 rounded-xl mb-8" />
          <div className="flex justify-center gap-4">
            <SkeletonBox className="h-12 w-36 rounded-xl" />
            <SkeletonBox className="h-12 w-36 rounded-xl" />
          </div>
        </section>
      </motion.div>
    )
  }

  return (
    <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }}>
      <section className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 200, damping: 15 }}
          className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6"
        >
          <CheckCircle size={40} className="text-green-600" />
        </motion.div>

        <h1 className="text-3xl lg:text-4xl font-semibold tracking-tight text-neutral-900 mb-3">
          Order Confirmed!
        </h1>
        <p className="text-neutral-600 mb-2">
          Your order has been placed successfully.
        </p>
        <p className="text-sm text-neutral-500 mb-8">
          Order ID: <span className="font-medium text-neutral-900">{orderId}</span>
        </p>

        <div className="bg-primary-50 rounded-xl p-6 mb-8 text-left">
          <div className="flex items-start gap-3">
            <Package size={20} className="text-primary-500 mt-0.5 shrink-0" />
            <div>
              <p className="font-medium text-neutral-900 mb-1">What's next?</p>
              <p className="text-sm text-neutral-600">
                Your order is being prepared. We'll send you a confirmation email with tracking
                details once your food is on the way. Estimated delivery: 25-35 minutes.
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap justify-center gap-4">
          <motion.button
            whileHover={{ y: -2 }}
            onClick={() => onNavigate('menu')}
            className="bg-primary-500 text-white px-8 py-3.5 rounded-xl font-medium text-sm hover:bg-primary-600 transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 min-h-[44px]"
          >
            Order Again
          </motion.button>
          <motion.button
            whileHover={{ y: -2 }}
            onClick={() => onNavigate('home')}
            className="border border-neutral-200 text-neutral-700 px-8 py-3.5 rounded-xl font-medium text-sm hover:bg-neutral-50 transition-colors focus:outline-none focus:ring-2 focus:ring-neutral-400 focus:ring-offset-2 min-h-[44px]"
          >
            Back to Home
          </motion.button>
        </div>
      </section>
    </motion.div>
  )
}
