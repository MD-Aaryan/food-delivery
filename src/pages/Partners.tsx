import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Star, Clock, Bike, Search, Soup, ArrowRight } from 'lucide-react'
import { usePageLoader } from '../hooks/usePageLoader'
import { SkeletonPartners } from '../components/Skeleton'

const partners = [
  {
    name: 'McDonald\'s',
    cuisine: 'American',
    rating: 4.3,
    reviews: 1234,
    time: '15-25 min',
    minOrder: '$5',
    deliveryFee: '$1.99',
    featured: true,
    desc: 'World-famous burgers, golden fries, and happy meals that never get old.',
    img: 'https://images.unsplash.com/photo-1561758033-d89a9ad46330?auto=format&fit=crop&q=80&w=600&h=400',
  },
  {
    name: 'KFC',
    cuisine: 'American',
    rating: 4.2,
    reviews: 987,
    time: '20-30 min',
    minOrder: '$8',
    deliveryFee: '$2.49',
    featured: true,
    desc: 'Finger-lickin\' good fried chicken with that secret 11-herb-and-spice recipe.',
    img: 'https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?auto=format&fit=crop&q=80&w=600&h=400',
  },
  {
    name: 'Pizza Hut',
    cuisine: 'Italian',
    rating: 4.1,
    reviews: 876,
    time: '25-35 min',
    minOrder: '$10',
    deliveryFee: '$2.99',
    featured: false,
    desc: 'Stuffed crust pizza, pasta bakes, and iconic pan pizzas delivered hot.',
    img: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=600&h=400',
  },
  {
    name: 'Subway',
    cuisine: 'Healthy',
    rating: 4.0,
    reviews: 654,
    time: '15-20 min',
    minOrder: '$6',
    deliveryFee: '$1.49',
    featured: false,
    desc: 'Custom subs, fresh veggies, and footlong sandwiches made your way.',
    img: 'https://images.unsplash.com/photo-1550304943-4f24f54ddde9?auto=format&fit=crop&q=80&w=600&h=400',
  },
  {
    name: 'Taco Bell',
    cuisine: 'Mexican',
    rating: 4.1,
    reviews: 543,
    time: '15-25 min',
    minOrder: '$5',
    deliveryFee: '$1.99',
    featured: false,
    desc: 'Crunchy tacos, burritos, and late-night cravings satisfied since 1962.',
    img: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&q=80&w=600&h=400',
  },
  {
    name: 'Domino\'s',
    cuisine: 'Italian',
    rating: 4.2,
    reviews: 1123,
    time: '20-30 min',
    minOrder: '$8',
    deliveryFee: '$2.49',
    featured: true,
    desc: 'Hot, fresh pizza delivered in 30 minutes or less — or it\'s free.',
    img: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&q=80&w=600&h=400',
  },
]

const cuisines = ['All', ...new Set(partners.map(p => p.cuisine))]

export default function Partners() {
  const loaded = usePageLoader(600)
  const [search, setSearch] = useState('')
  const [cuisine, setCuisine] = useState('All')

  const filtered = partners.filter(p => {
    const matchCuisine = cuisine === 'All' || p.cuisine === cuisine
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.cuisine.toLowerCase().includes(search.toLowerCase())
    return matchCuisine && matchSearch
  })

  if (!loaded) {
    return (
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <SkeletonPartners />
        </section>
      </motion.div>
    )
  }

  return (
    <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }}>
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="text-center mb-12">
          <span className="text-primary-500 font-medium text-sm tracking-widest uppercase">Our Network</span>
          <h1 className="text-3xl lg:text-4xl font-semibold tracking-[-0.025em] text-neutral-900 mt-3 mb-3">
            Restaurant Partners
          </h1>
          <p className="text-neutral-600 max-w-lg mx-auto">
            We partner with the best local restaurants to bring you quality food, fast.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <div className="relative flex-1 max-w-md">
            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400" />
            <input
              type="text"
              placeholder="Search restaurants or cuisines..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full pl-11 pr-4 py-3 rounded-xl bg-white border border-neutral-200 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>
          <div className="flex gap-2 overflow-x-auto scrollbar-custom">
            {cuisines.map(c => (
              <button
                key={c}
                onClick={() => setCuisine(c)}
                className={`shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  cuisine === c
                    ? 'bg-primary-500 text-white'
                    : 'bg-white border border-neutral-200 text-neutral-600 hover:border-neutral-300'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={cuisine + search}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filtered.map((p, i) => (
              <motion.div
                key={p.name}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.03 }}
                whileHover={{ y: -5 }}
                className="bg-white rounded-2xl border border-neutral-100 overflow-hidden shadow-sm group"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={p.img}
                    alt={p.name}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                  {p.featured && (
                    <span className="absolute top-3 left-3 bg-primary-500 text-white text-xs font-medium px-3 py-1 rounded-full shadow-lg">
                      Featured
                    </span>
                  )}
                  <span className="absolute bottom-3 right-3 bg-white/90 text-neutral-900 text-xs font-medium px-3 py-1 rounded-full shadow-sm flex items-center gap-1">
                    <Clock size={12} />
                    {p.time}
                  </span>
                </div>
                <div className="p-5">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-semibold text-neutral-900">{p.name}</h3>
                    <span className="text-xs bg-neutral-100 text-neutral-500 px-2 py-0.5 rounded-full">{p.cuisine}</span>
                  </div>
                  <p className="text-sm text-neutral-500 mb-3 line-clamp-2">{p.desc}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3 text-sm">
                      <span className="flex items-center gap-1 text-neutral-600">
                        <Star size={14} className="text-amber-400 fill-amber-400" />
                        {p.rating}
                        <span className="text-neutral-400">({p.reviews})</span>
                      </span>
                      <span className="flex items-center gap-1 text-neutral-600">
                        <Bike size={14} className="text-neutral-400" />
                        {p.deliveryFee}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between mt-4 pt-4 border-t border-neutral-100">
                    <span className="text-xs text-neutral-500">Min. {p.minOrder}</span>
                    <motion.button
                      whileHover={{ x: 3 }}
                      onClick={() => window.scrollTo(0, 0)}
                      className="text-sm font-medium text-primary-500 hover:text-primary-600 transition-colors inline-flex items-center gap-1"
                    >
                      View Menu <ArrowRight size={14} />
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {filtered.length === 0 && (
          <div className="text-center py-16 text-neutral-400">
            <Soup size={40} className="mx-auto mb-3" />
            <p className="text-lg">No partners found</p>
            <p className="text-sm mt-1">Try a different search or cuisine filter</p>
          </div>
        )}
      </section>
    </motion.div>
  )
}
