import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, CheckCircle2, ChefHat, Leaf, Recycle, Star, Rocket, Award } from 'lucide-react'

const trustItems = [
  { label: '100% Fresh Daily', sub: 'Never frozen, always farm-fresh' },
  { label: 'Local Master Chefs', sub: 'Expertly crafted by neighborhood talent' },
  { label: 'Contactless Delivery', sub: 'Safe, no-contact drop-off every time' },
]

const pillars = [
  {
    icon: ChefHat,
    title: 'Empowering Local Chefs',
    desc: 'We partner with independent home-cooks and neighborhood restaurants to bring you authentic, homemade flavors you won\'t find anywhere else.',
  },
  {
    icon: Leaf,
    title: 'Zero-Compromise Freshness',
    desc: 'Every ingredient is sourced daily. We never freeze, never pre-pack, and never compromise on the quality that lands on your plate.',
  },
  {
    icon: Recycle,
    title: 'Eco-Friendly Packaging',
    desc: 'Our containers are 100% compostable and plastic-free. Great food shouldn\'t cost the earth.',
  },
]

const signatureItems = [
  {
    name: 'Signature Truffle Burger',
    desc: 'Handcrafted with love and secret house sauce',
    price: '$16.99',
    tag: 'Chef\'s Pick',
    img: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=600&h=400',
  },
  {
    name: 'Wild Mushroom Risotto',
    desc: 'Creamy arborio with porcini & aged parmesan',
    price: '$18.99',
    tag: 'Most Ordered',
    img: 'https://images.unsplash.com/photo-1476124369491-e7addf5db371?auto=format&fit=crop&q=80&w=600&h=400',
  },
  {
    name: 'Mango Sticky Rice',
    desc: 'Thai dessert with coconut cream & toasted sesame',
    price: '$9.99',
    tag: 'Customer Favorite',
    img: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&q=80&w=600&h=400',
  },
]

const testimonials = [
  {
    name: 'Sarah M.',
    role: 'College Student',
    avatar: 'SM',
    rating: 5,
    text: 'When late-night cravings hit during study sessions, QuickBite delivered piping-hot meals in 20 minutes. Absolute lifesaver!',
  },
  {
    name: 'James K.',
    role: 'Software Engineer',
    avatar: 'JK',
    rating: 5,
    text: 'The quality is incredible. You can taste the freshness in every bite. I\'ve completely stopped ordering from anywhere else.',
  },
  {
    name: 'Priya R.',
    role: 'Registered Dietitian',
    avatar: 'PR',
    rating: 5,
    text: 'As a dietitian, I\'m picky about ingredients. QuickBite\'s transparency and farm-fresh sourcing won me over completely.',
  },
]

const categories = [
  { name: 'Pizza', emoji: '🍕', count: '24 items', img: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&q=80&w=400&h=300' },
  { name: 'Burgers', emoji: '🍔', count: '18 items', img: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=400&h=300' },
  { name: 'Sushi', emoji: '🍣', count: '15 items', img: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&q=80&w=400&h=300' },
  { name: 'Salads', emoji: '🥗', count: '12 items', img: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=400&h=300' },
  { name: 'Asian', emoji: '🍜', count: '20 items', img: 'https://images.unsplash.com/photo-1555126634-323283e090fa?auto=format&fit=crop&q=80&w=400&h=300' },
  { name: 'Italian', emoji: '🍝', count: '16 items', img: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&q=80&w=400&h=300' },
  { name: 'Mexican', emoji: '🌮', count: '14 items', img: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&q=80&w=400&h=300' },
  { name: 'Desserts', emoji: '🍰', count: '22 items', img: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&q=80&w=400&h=300' },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
}

const heroImages = [
  'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&q=80&w=1000',
  'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&q=80&w=1000',
  'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=1000',
]

function AutoRotateImage() {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => setIndex(i => (i + 1) % heroImages.length), 3000)
    return () => clearInterval(timer)
  }, [])

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.25, duration: 0.6 }}
      className="relative"
    >
      <motion.div
        whileHover={{ rotate: 0 }}
        className="rounded-2xl overflow-hidden -rotate-2 shadow-xl transition-transform duration-500"
      >
        <div className="relative w-full h-[400px] lg:h-[520px]">
          <AnimatePresence mode="wait">
            <motion.img
              key={index}
              src={heroImages[index]}
              alt="Delicious food spread"
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.5 }}
              className="absolute inset-0 w-full h-full object-cover"
            />
          </AnimatePresence>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.5 }}
        className="absolute -bottom-5 -left-4 bg-white rounded-xl shadow-lg px-5 py-3.5 flex items-center gap-3"
      >
        <Rocket size={20} className="text-primary-500" />
        <div>
          <p className="text-sm font-semibold text-neutral-900">First Order Special</p>
          <p className="text-xs text-green-600 font-medium">Zero delivery fees applied</p>
        </div>
      </motion.div>
    </motion.div>
  )
}

import { usePageLoader } from '../hooks/usePageLoader'
import { SkeletonHero, SkeletonBox, SkeletonCard } from '../components/Skeleton'

export default function Home({ onNavigate }: { onNavigate: (v: string) => void }) {
  const loaded = usePageLoader(700)

  if (!loaded) {
    return (
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-24">
        <SkeletonHero />
        <div className="mt-20 space-y-6">
          <SkeletonBox className="h-8 w-72 mx-auto" />
          <div className="grid md:grid-cols-3 gap-8">
            <SkeletonCard hasImage={false} />
            <SkeletonCard hasImage={false} />
            <SkeletonCard hasImage={false} />
          </div>
        </div>
      </motion.div>
    )
  }

  return (
    <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }}>
      {/* ─── 1. Hero Section ─── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-24">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Column */}
          <motion.div variants={containerVariants} initial="hidden" animate="visible">
            <motion.div
              variants={itemVariants}
              className="inline-flex items-center gap-2 bg-primary-50 text-primary-700 px-4 py-2 rounded-full text-sm font-medium mb-6"
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-primary-500" />
              </span>
              Lightning-fast delivery in 20 minutes
            </motion.div>

            <motion.h1
              variants={itemVariants}
              className="text-4xl lg:text-6xl font-semibold tracking-[-0.025em] text-neutral-900 leading-tight mb-6"
            >
              Homestyle flavor, zero kitchen effort.
              <br />
              <span className="text-primary-500">Your favorite comfort food is just a click away.</span>
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="text-neutral-600 text-lg mb-8 max-w-lg leading-relaxed"
            >
              Fresh ingredients, local master chefs, and piping-hot delivery straight to your doorstep.
            </motion.p>

            <motion.div variants={itemVariants} className="flex flex-wrap gap-4 mb-10">
              <motion.button
                whileHover={{ y: -2 }}
                onClick={() => onNavigate('menu')}
                className="bg-primary-500 text-white px-8 py-3.5 rounded-xl font-medium text-sm hover:bg-primary-600 transition-colors inline-flex items-center gap-2 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 min-h-[44px]"
              >
                Explore Menu
                <ArrowRight size={16} />
              </motion.button>
              <motion.button
                whileHover={{ y: -2 }}
                onClick={() => onNavigate('about')}
                className="border border-neutral-200 text-neutral-700 px-8 py-3.5 rounded-xl font-medium text-sm hover:bg-neutral-50 transition-colors focus:outline-none focus:ring-2 focus:ring-neutral-400 focus:ring-offset-2 min-h-[44px]"
              >
                How It Works
              </motion.button>
            </motion.div>

            <motion.div
              variants={containerVariants}
              className="flex flex-col sm:flex-row gap-4 sm:gap-8 pt-8 border-t border-neutral-100"
            >
              {trustItems.map(item => (
                <motion.div
                  key={item.label}
                  variants={itemVariants}
                  className="flex items-start gap-2.5"
                >
                  <CheckCircle2 size={18} className="text-green-500 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-neutral-900">{item.label}</p>
                    <p className="text-xs text-neutral-500">{item.sub}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right Column */}
          <AutoRotateImage />
        </div>
      </section>

      {/* ─── 2. "Why We Care" Storytelling Strip ─── */}
      <section className="bg-neutral-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <span className="text-primary-500 font-medium text-sm tracking-widest uppercase">Why QuickBite</span>
            <h2 className="text-3xl lg:text-4xl font-semibold tracking-[-0.025em] text-neutral-900 mt-3 mb-4">
              We care about what lands on your table
            </h2>
            <p className="text-neutral-600 max-w-2xl mx-auto">
              Every meal tells a story — of the chef who prepared it, the ingredients that went into it,
              and the planet we share. Here's what drives us.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {pillars.map((p, i) => (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -4 }}
                className="bg-white rounded-2xl border border-neutral-100 p-8 shadow-sm"
              >
                <div className="w-14 h-14 bg-primary-50 rounded-xl flex items-center justify-center mb-5">
                  <p.icon size={26} className="text-primary-500" />
                </div>
                <h3 className="text-lg font-semibold text-neutral-900 mb-3">{p.title}</h3>
                <p className="text-neutral-600 text-sm leading-relaxed">{p.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Categories Section ─── */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <span className="text-primary-500 font-medium text-sm tracking-widest uppercase">Categories</span>
            <h2 className="text-3xl lg:text-4xl font-semibold tracking-[-0.025em] text-neutral-900 mt-3 mb-4">
              Browse by category
            </h2>
            <p className="text-neutral-600 max-w-lg mx-auto">
              From classic comfort food to exotic flavors — find exactly what you're craving.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-4 gap-5">
            {categories.map((cat, i) => (
              <motion.button
                key={cat.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                whileHover={{ y: -4 }}
                onClick={() => onNavigate('menu')}
                className="group relative rounded-2xl overflow-hidden aspect-square shadow-sm border border-neutral-100 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
              >
                <img
                  src={cat.img}
                  alt={cat.name}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-4 text-left">
                  <span className="text-2xl block mb-1">{cat.emoji}</span>
                  <h3 className="text-white font-semibold text-sm">{cat.name}</h3>
                  <p className="text-white/70 text-xs">{cat.count}</p>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* ─── 3. Sensory Cravings & Menu Teaser ─── */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <h2 className="text-3xl lg:text-4xl font-semibold tracking-[-0.025em] text-neutral-900 mb-3">
              Craving something special?
            </h2>
            <p className="text-neutral-600 max-w-lg mx-auto">
              From handcrafted burgers to soul-warming desserts — these signature dishes are
              why our customers keep coming back.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {signatureItems.map((item, i) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -4 }}
                className="bg-white rounded-2xl border border-neutral-100 overflow-hidden shadow-sm group"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={item.img}
                    alt={item.name}
                    className="w-full h-52 object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-3 left-3 bg-white/90 text-neutral-900 text-xs font-medium px-3 py-1 rounded-full shadow-sm">
                    {item.tag}
                  </span>
                </div>
                <div className="p-5">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-semibold text-neutral-900">{item.name}</h3>
                    <span className="text-sm font-bold text-primary-500">{item.price}</span>
                  </div>
                  <p className="text-sm text-neutral-500">{item.desc}</p>
                  <motion.button
                    whileHover={{ y: -1 }}
                    onClick={() => onNavigate('menu')}
                    className="mt-4 text-sm font-medium text-primary-500 hover:text-primary-600 transition-colors inline-flex items-center gap-1"
                  >
                    Order Now <ArrowRight size={14} />
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── 4. Social Proof & Community Trust ─── */}
      <section className="bg-neutral-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <span className="text-primary-500 font-medium text-sm tracking-widest uppercase">Social Proof</span>
            <h2 className="text-3xl lg:text-4xl font-semibold tracking-[-0.025em] text-neutral-900 mt-3">
              Loved by thousands of foodies
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -3 }}
                className="bg-white rounded-2xl border border-neutral-100 p-6 shadow-sm"
              >
                <div className="flex items-center gap-1 mb-3">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star key={j} size={15} className="fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-sm text-neutral-600 leading-relaxed mb-5">&ldquo;{t.text}&rdquo;</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary-100 text-primary-600 text-sm font-semibold flex items-center justify-center">
                    {t.avatar}
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5">
                      <p className="text-sm font-medium text-neutral-900">{t.name}</p>
                      <Award size={12} className="text-primary-500" />
                    </div>
                    <p className="text-xs text-neutral-500">{t.role} · Verified</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── 5. Final Emotional Closing Banner ─── */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-orange-50 rounded-2xl p-10 lg:p-16 text-center"
          >
            <motion.h2
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-3xl lg:text-4xl font-semibold tracking-[-0.025em] text-neutral-900 mb-4"
            >
              Hungry? Make your day a little more delicious.
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-neutral-600 max-w-md mx-auto mb-8"
            >
              Join thousands of happy customers. Fresh food, fast delivery, zero hassle.
            </motion.p>
            <motion.button
              whileHover={{ y: -2 }}
              onClick={() => onNavigate('menu')}
              className="bg-primary-500 text-white px-10 py-4 rounded-xl font-medium text-base hover:bg-primary-600 transition-colors inline-flex items-center gap-2 shadow-lg shadow-primary-500/25 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 min-h-[44px]"
            >
              Order Your First Meal Now
              <ArrowRight size={18} />
            </motion.button>
          </motion.div>
        </div>
      </section>
    </motion.div>
  )
}
