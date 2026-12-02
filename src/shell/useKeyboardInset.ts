import { useEffect } from 'react'

export function useKeyboardInset() {
  useEffect(() => {
    const viewport = window.visualViewport
    if (!viewport) return

    const sync = () => {
      const overlap = window.innerHeight - viewport.height - viewport.offsetTop
      const next = overlap > 80 ? Math.round(overlap) : 0
      document.documentElement.style.setProperty('--keyboard', `${next}px`)
    }

    viewport.addEventListener('resize', sync)
    viewport.addEventListener('scroll', sync)
    sync()
    return () => {
      viewport.removeEventListener('resize', sync)
      viewport.removeEventListener('scroll', sync)
      document.documentElement.style.removeProperty('--keyboard')
    }
  }, [])
}
