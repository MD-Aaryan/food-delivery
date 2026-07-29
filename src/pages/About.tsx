import { motion } from 'framer-motion'
import { UtensilsCrossed, Users, Building2, Award } from 'lucide-react'
import { usePageLoader } from '../hooks/usePageLoader'
import { SkeletonBox } from '../components/Skeleton'

const stats = [
  { icon: Building2, value: '200+', label: 'Restaurants' },
  { icon: Users, value: '50k+', label: 'Happy Customers' },
  { icon: UtensilsCrossed, value: '10k+', label: 'Daily Orders' },
  { icon: Award, value: '4.8', label: 'Average Rating' },
]

export default function About() {
  const loaded = usePageLoader(600)

  if (!loaded) {
    return (
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
            <div className="space-y-4">
              <SkeletonBox className="h-10 w-full" />
              <SkeletonBox className="h-10 w-3/4" />
              <SkeletonBox className="h-5 w-full" />
              <SkeletonBox className="h-5 w-full" />
            </div>
            <SkeletonBox className="h-[400px] w-full" />
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
            {Array.from({ length: 4 }).map((_, i) => (
              <SkeletonBox key={i} className="h-32" />
            ))}
          </div>
          <SkeletonBox className="h-48 rounded-2xl" />
        </section>
      </motion.div>
    )
  }

  return (
    <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }}>
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
          <div>
            <h1 className="text-3xl lg:text-4xl font-semibold tracking-tight text-neutral-900 mb-6">
              We're on a mission to bring the world's best food to your door
            </h1>
            <p className="text-neutral-600 mb-4 leading-relaxed">
              QuickBite started with a simple idea: great food should be accessible to everyone, 
              anytime. What began as a small operation in a single neighborhood has grown into 
              a platform connecting thousands of hungry customers with their favorite local restaurants.
            </p>
            <p className="text-neutral-600 leading-relaxed">
              We believe in quality, speed, and reliability. Every order is handled with care, 
              from the moment you click "order" to the second it arrives at your doorstep.
            </p>
          </div>
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="rounded-2xl overflow-hidden shadow-lg"
          >
            <img
              src="https://images.unsplash.com/photo-1526367790999-0150786686a2?auto=format&fit=crop&q=80&w=1200"
              alt="Our team"
              className="w-full h-[400px] object-cover"
            />
          </motion.div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-white rounded-xl border border-neutral-100 p-6 text-center shadow-sm"
            >
              <div className="w-12 h-12 bg-primary-50 rounded-xl flex items-center justify-center mx-auto mb-3">
                <s.icon size={22} className="text-primary-500" />
              </div>
              <p className="text-2xl font-bold text-neutral-900">{s.value}</p>
              <p className="text-sm text-neutral-500">{s.label}</p>
            </motion.div>
          ))}
        </div>

        <div className="bg-primary-50 rounded-2xl p-8 lg:p-12 text-center">
          <h2 className="text-2xl lg:text-3xl font-semibold tracking-tight text-neutral-900 mb-4">
            Hungry? Let's fix that.
          </h2>
          <p className="text-neutral-600 max-w-lg mx-auto mb-6">
            Join thousands of satisfied customers and experience the easiest way to get food delivered.
          </p>
          <button
            onClick={() => window.scrollTo(0, 0)}
            className="bg-primary-500 text-white px-8 py-3.5 rounded-xl font-medium text-sm hover:bg-primary-600 transition-colors inline-block focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 min-h-[44px]"
          >
            Start Ordering
          </button>
        </div>
      </section>
    </motion.div>
  )
}
