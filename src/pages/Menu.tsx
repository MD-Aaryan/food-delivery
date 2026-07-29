import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, Plus, Check } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { usePageLoader } from '../hooks/usePageLoader'
import { SkeletonGrid } from '../components/Skeleton'

const categories = ['All', 'Pizza', 'Burgers', 'Salads', 'Sushi', 'Asian', 'Italian', 'Mexican', 'Desserts']

const menuItems = [
  { id: 1, name: 'Margherita Pizza', category: 'Pizza', price: 14.99, desc: 'Classic tomato, mozzarella, basil', img: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&q=80&w=600&h=400' },
  { id: 2, name: 'BBQ Burger', category: 'Burgers', price: 12.99, desc: 'Angus beef, cheddar, onion rings', img: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=600&h=400' },
  { id: 3, name: 'Caesar Salad', category: 'Salads', price: 10.99, desc: 'Romaine, parmesan, croutons', img: 'https://images.unsplash.com/photo-1546793665-c74683f339c1?auto=format&fit=crop&q=80&w=600&h=400' },
  { id: 4, name: 'Dragon Roll', category: 'Sushi', price: 16.99, desc: 'Shrimp tempura, avocado, eel sauce', img: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&q=80&w=600&h=400' },
  { id: 5, name: 'Pad Thai', category: 'Asian', price: 13.99, desc: 'Rice noodles, peanuts, lime', img: 'https://images.unsplash.com/photo-1559314809-0d155014e29e?auto=format&fit=crop&q=80&w=600&h=400' },
  { id: 6, name: 'Pasta Carbonara', category: 'Italian', price: 15.99, desc: 'Spaghetti, pancetta, egg yolk', img: 'https://images.unsplash.com/photo-1612874742237-6526221588e3?auto=format&fit=crop&q=80&w=600&h=400' },
  { id: 7, name: 'Street Tacos', category: 'Mexican', price: 11.99, desc: 'Three al pastor tacos, salsa verde', img: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&q=80&w=600&h=400' },
  { id: 8, name: 'Pepperoni Pizza', category: 'Pizza', price: 15.99, desc: 'Pepperoni, mozzarella, oregano', img: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&q=80&w=600&h=400' },
  { id: 9, name: 'Chicken Burger', category: 'Burgers', price: 11.99, desc: 'Crispy chicken, lettuce, mayo', img: 'https://images.unsplash.com/photo-1606755962773-d324e0a13030?auto=format&fit=crop&q=80&w=600&h=400' },
  { id: 10, name: 'Greek Salad', category: 'Salads', price: 9.99, desc: 'Feta, olives, cucumber, tomato', img: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&q=80&w=600&h=400' },
  { id: 11, name: 'Tonkotsu Ramen', category: 'Asian', price: 14.99, desc: 'Pork broth, chashu, soft egg', img: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&q=80&w=600&h=400' },
  { id: 12, name: 'Tiramisu', category: 'Desserts', price: 7.99, desc: 'Coffee-soaked ladyfingers, mascarpone', img: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&q=80&w=600&h=400' },
]

export default function Menu() {
  const loaded = usePageLoader(600)
  const [activeCat, setActiveCat] = useState('All')
  const [search, setSearch] = useState('')
  const [addedIds, setAddedIds] = useState<Set<number>>(new Set())
  const { addToCart } = useCart()

  const filtered = menuItems.filter(item => {
    const matchCat = activeCat === 'All' || item.category === activeCat
    const matchSearch = item.name.toLowerCase().includes(search.toLowerCase())
    return matchCat && matchSearch
  })

  const handleAdd = (item: typeof menuItems[0]) => {
    addToCart({ id: item.id, name: item.name, price: item.price, image: item.img })
    setAddedIds(prev => new Set(prev).add(item.id))
    setTimeout(() => setAddedIds(prev => {
      const next = new Set(prev)
      next.delete(item.id)
      return next
    }), 1000)
  }

  if (!loaded) {
    return (
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <SkeletonGrid count={6} />
        </section>
      </motion.div>
    )
  }

  return (
    <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }}>
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="text-center mb-10">
          <h1 className="text-3xl lg:text-4xl font-semibold tracking-tight text-neutral-900 mb-3">
            Our Menu
          </h1>
          <p className="text-neutral-600">Discover delicious food crafted just for you</p>
        </div>

        <div className="relative max-w-md mx-auto mb-8">
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400" />
          <input
            type="text"
            placeholder="Search menu items..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full pl-11 pr-4 py-3 rounded-xl bg-white border border-neutral-200 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-shadow"
          />
        </div>

        <div className="flex gap-2 overflow-x-auto pb-4 mb-8 scrollbar-custom">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCat(cat)}
              className={`shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                activeCat === cat
                  ? 'bg-primary-500 text-white'
                  : 'bg-white border border-neutral-200 text-neutral-600 hover:border-neutral-300'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((item, i) => {
            const justAdded = addedIds.has(item.id)
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.03 }}
                whileHover={{ y: -4 }}
                className="bg-white rounded-xl border border-neutral-100 overflow-hidden shadow-sm"
              >
                <div className="relative">
                  <img src={item.img} alt={item.name} className="w-full h-48 object-cover" />
                  <AnimatePresence>
                    {justAdded && (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        exit={{ scale: 0 }}
                        className="absolute inset-0 bg-black/30 flex items-center justify-center"
                      >
                        <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center">
                          <Check size={24} className="text-white" />
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => handleAdd(item)}
                    className="absolute bottom-3 right-3 w-10 h-10 bg-white rounded-full shadow-md flex items-center justify-center hover:bg-primary-50 transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500"
                  >
                    <Plus size={18} className="text-primary-500" />
                  </motion.button>
                </div>
                <div className="p-4">
                  <div className="flex items-start justify-between mb-1">
                    <h3 className="font-medium text-neutral-900">{item.name}</h3>
                    <span className="text-sm font-semibold text-primary-500">${item.price.toFixed(2)}</span>
                  </div>
                  <p className="text-sm text-neutral-500">{item.desc}</p>
                  <span className="inline-block mt-2 text-xs text-neutral-400 bg-neutral-50 px-2 py-0.5 rounded">
                    {item.category}
                  </span>
                </div>
              </motion.div>
            )
          })}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-16 text-neutral-400">
            <p className="text-lg">No items found</p>
            <p className="text-sm mt-1">Try a different search or category</p>
          </div>
        )}
      </section>
    </motion.div>
  )
}
