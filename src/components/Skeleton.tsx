import { motion } from 'framer-motion'

export function SkeletonBox({ className = '' }: { className?: string }) {
  return (
    <div className={`relative overflow-hidden bg-neutral-100 rounded-xl ${className}`}>
      <motion.div
        animate={{ x: ['-100%', '100%'] }}
        transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent"
      />
    </div>
  )
}

export function SkeletonCard({ hasImage = true }: { hasImage?: boolean }) {
  return (
    <div className="bg-white rounded-xl border border-neutral-100 overflow-hidden shadow-sm">
      {hasImage && <SkeletonBox className="w-full h-48" />}
      <div className="p-4 space-y-3">
        <SkeletonBox className="h-5 w-3/4" />
        <SkeletonBox className="h-4 w-full" />
        <SkeletonBox className="h-4 w-1/2" />
      </div>
    </div>
  )
}

export function SkeletonHero() {
  return (
    <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
      <div className="space-y-6">
        <SkeletonBox className="h-8 w-64 rounded-full" />
        <SkeletonBox className="h-16 w-full" />
        <SkeletonBox className="h-16 w-3/4" />
        <SkeletonBox className="h-6 w-96" />
        <div className="flex gap-4">
          <SkeletonBox className="h-12 w-36 rounded-xl" />
          <SkeletonBox className="h-12 w-36 rounded-xl" />
        </div>
        <div className="flex gap-8 pt-8 border-t border-neutral-100">
          <SkeletonBox className="h-14 w-40" />
          <SkeletonBox className="h-14 w-40" />
          <SkeletonBox className="h-14 w-40" />
        </div>
      </div>
      <SkeletonBox className="h-[520px] w-full rounded-2xl -rotate-2" />
    </div>
  )
}

export function SkeletonGrid({ count = 6 }: { count?: number }) {
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {Array.from({ length: count }).map((_, i) => (
        <SkeletonCard key={i} />
      ))}
    </div>
  )
}

export function SkeletonPartners() {
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {Array.from({ length: 6 }).map((_, i) => (
        <div key={i} className="bg-white rounded-xl border border-neutral-100 overflow-hidden shadow-sm">
          <SkeletonBox className="w-full h-48" />
          <div className="p-5 space-y-3">
            <SkeletonBox className="h-5 w-1/2" />
            <SkeletonBox className="h-4 w-1/3" />
            <div className="flex gap-4">
              <SkeletonBox className="h-4 w-16" />
              <SkeletonBox className="h-4 w-20" />
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

export function SkeletonText({ lines = 3 }: { lines?: number }) {
  return (
    <div className="space-y-3">
      {Array.from({ length: lines }).map((_, i) => (
        <SkeletonBox key={i} className={`h-4 ${i === lines - 1 ? 'w-2/3' : 'w-full'}`} />
      ))}
    </div>
  )
}
