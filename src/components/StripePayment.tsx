import { useState } from 'react'
import { motion } from 'framer-motion'
import { CreditCard, Lock } from 'lucide-react'

export default function StripePayment({ total, onSuccess }: { total: number; onSuccess: () => void }) {
  const [card, setCard] = useState({ number: '', exp: '', cvc: '' })
  const [processing, setProcessing] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setProcessing(true)
    await new Promise(r => setTimeout(r, 1500))
    setProcessing(false)
    onSuccess()
  }

  const formatCard = (v: string) => v.replace(/\D/g, '').replace(/(.{4})/g, '$1 ').trim().slice(0, 19)
  const formatExp = (v: string) => v.replace(/\D/g, '').replace(/(\d{2})(\d)/, '$1/$2').slice(0, 5)

  return (
    <form onSubmit={handleSubmit}>
      <div className="bg-white rounded-xl border border-neutral-100 p-6 shadow-sm">
        <div className="flex items-center gap-2 mb-4">
          <CreditCard size={18} className="text-primary-500" />
          <h2 className="font-semibold text-neutral-900">Payment</h2>
        </div>

        <div className="space-y-3 mb-4">
          <div>
            <label className="block text-xs font-medium text-neutral-500 mb-1">Card Number</label>
            <input
              type="text"
              inputMode="numeric"
              required
              placeholder="4242 4242 4242 4242"
              value={card.number}
              onChange={e => setCard({ ...card, number: formatCard(e.target.value) })}
              className="w-full px-4 py-3 rounded-xl bg-neutral-50 border border-neutral-200 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-neutral-500 mb-1">Expiry</label>
              <input
                type="text"
                inputMode="numeric"
                required
                placeholder="MM/YY"
                value={card.exp}
                onChange={e => setCard({ ...card, exp: formatExp(e.target.value) })}
                className="w-full px-4 py-3 rounded-xl bg-neutral-50 border border-neutral-200 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-neutral-500 mb-1">CVC</label>
              <input
                type="text"
                inputMode="numeric"
                required
                placeholder="123"
                maxLength={4}
                value={card.cvc}
                onChange={e => setCard({ ...card, cvc: e.target.value.replace(/\D/g, '').slice(0, 4) })}
                className="w-full px-4 py-3 rounded-xl bg-neutral-50 border border-neutral-200 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>
          </div>
        </div>

        <div className="flex items-center gap-1.5 text-xs text-neutral-400 mb-4">
          <Lock size={12} />
          <span>Mock payment — no real charge</span>
        </div>

        <motion.button
          whileHover={{ y: -2 }}
          type="submit"
          disabled={processing}
          className="w-full bg-primary-500 text-white py-3.5 rounded-xl font-medium text-sm hover:bg-primary-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 min-h-[44px]"
        >
          {processing ? 'Processing…' : `Pay $${total.toFixed(2)}`}
        </motion.button>
      </div>
    </form>
  )
}
