import { useState, useCallback, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { CartProvider } from './context/CartContext'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Menu from './pages/Menu'
import Partners from './pages/Partners'
import About from './pages/About'
import Contact from './pages/Contact'
import Cart from './pages/Cart'
import Checkout from './pages/Checkout'
import OrderConfirmed from './pages/OrderConfirmed'

type View = 'home' | 'menu' | 'partners' | 'about' | 'contact' | 'cart' | 'checkout' | 'order-confirmed'

function App() {
  const [loading, setLoading] = useState(true)
  const [currentView, setCurrentView] = useState<View>('home')

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1500)
    return () => clearTimeout(timer)
  }, [])

  const navigate = useCallback((view: string) => {
    setCurrentView(view as View)
    window.scrollTo(0, 0)
  }, [])

  const renderView = () => {
    switch (currentView) {
      case 'home':
        return <Home onNavigate={navigate} />
      case 'menu':
        return <Menu />
      case 'partners':
        return <Partners />
      case 'about':
        return <About />
      case 'contact':
        return <Contact />
      case 'cart':
        return <Cart onNavigate={navigate} />
      case 'checkout':
        return <Checkout onNavigate={navigate} onOrderPlaced={() => navigate('order-confirmed')} />
      case 'order-confirmed':
        return <OrderConfirmed onNavigate={navigate} />
      default:
        return <Home onNavigate={navigate} />
    }
  }

  return (
    <CartProvider>
      <AnimatePresence>
        {loading && (
          <motion.div
            key="loader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="fixed inset-0 z-[100] bg-white flex flex-col items-center justify-center"
          >
            <motion.div
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-16 h-16 bg-primary-500 rounded-2xl flex items-center justify-center mb-6"
            >
              <span className="text-white font-bold text-2xl">QB</span>
            </motion.div>
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: 120 }}
              transition={{ duration: 1.2, ease: 'easeInOut' }}
              className="h-1 bg-primary-100 rounded-full overflow-hidden"
            >
              <motion.div
                animate={{ x: ['-100%', '100%'] }}
                transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                className="h-full w-full bg-primary-500 rounded-full"
              />
            </motion.div>
            <p className="text-neutral-500 text-sm mt-4 font-medium">Loading deliciousness...</p>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="min-h-screen flex flex-col scrollbar-custom">
        <Navbar currentView={currentView} onNavigate={navigate} />
        <main className="flex-1">{renderView()}</main>
        <Footer />
      </div>
    </CartProvider>
  )
}

export default App
