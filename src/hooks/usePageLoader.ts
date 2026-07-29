import { useState, useEffect } from 'react'

export function usePageLoader(delay = 600) {
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setReady(true), delay)
    return () => clearTimeout(timer)
  }, [delay])

  return ready
}
