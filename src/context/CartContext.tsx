import { createContext, useContext, useReducer, type ReactNode } from 'react'

export interface CartItem {
  id: number
  name: string
  price: number
  quantity: number
  image: string
}

interface CartState {
  items: CartItem[]
}

type CartAction =
  | { type: 'ADD'; payload: Omit<CartItem, 'quantity'> }
  | { type: 'REMOVE'; payload: number }
  | { type: 'UPDATE_QTY'; payload: { id: number; qty: number } }
  | { type: 'CLEAR' }

interface CartContextType {
  items: CartItem[]
  addToCart: (item: Omit<CartItem, 'quantity'>) => void
  removeFromCart: (id: number) => void
  updateQuantity: (id: number, qty: number) => void
  clearCart: () => void
  itemCount: number
  subtotal: number
  tax: number
  deliveryFee: number
  total: number
}

const CartContext = createContext<CartContextType | null>(null)

const DELIVERY_FEE = 2.99
const TAX_RATE = 0.08

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case 'ADD': {
      const existing = state.items.find(i => i.id === action.payload.id)
      if (existing) {
        return {
          items: state.items.map(i =>
            i.id === action.payload.id ? { ...i, quantity: i.quantity + 1 } : i
          ),
        }
      }
      return { items: [...state.items, { ...action.payload, quantity: 1 }] }
    }
    case 'REMOVE':
      return { items: state.items.filter(i => i.id !== action.payload) }
    case 'UPDATE_QTY':
      return {
        items: state.items.map(i =>
          i.id === action.payload.id ? { ...i, quantity: action.payload.qty } : i
        ),
      }
    case 'CLEAR':
      return { items: [] }
    default:
      return state
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, { items: [] })

  const addToCart = (item: Omit<CartItem, 'quantity'>) =>
    dispatch({ type: 'ADD', payload: item })

  const removeFromCart = (id: number) =>
    dispatch({ type: 'REMOVE', payload: id })

  const updateQuantity = (id: number, qty: number) =>
    dispatch({ type: 'UPDATE_QTY', payload: { id, qty } })

  const clearCart = () => dispatch({ type: 'CLEAR' })

  const itemCount = state.items.reduce((sum, i) => sum + i.quantity, 0)
  const subtotal = state.items.reduce((sum, i) => sum + i.price * i.quantity, 0)
  const tax = subtotal * TAX_RATE
  const deliveryFee = subtotal > 0 ? DELIVERY_FEE : 0
  const total = subtotal + tax + deliveryFee

  return (
    <CartContext.Provider
      value={{ items: state.items, addToCart, removeFromCart, updateQuantity, clearCart, itemCount, subtotal, tax, deliveryFee, total }}
    >
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within CartProvider')
  return ctx
}
