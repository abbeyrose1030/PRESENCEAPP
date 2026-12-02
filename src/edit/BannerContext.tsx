import { createContext, useCallback, useContext, useMemo, useRef, useState, type ReactNode } from 'react'

type Banner = {
  id: string
  text: string
}

type BannerValue = {
  banner: Banner | null
  showBanner: (text: string, ms: number) => void
  dismiss: () => void
}

const BannerContext = createContext<BannerValue | null>(null)

export function BannerProvider({ children }: { children: ReactNode }) {
  const [banner, setBanner] = useState<Banner | null>(null)
  const timer = useRef<number | null>(null)

  const dismiss = useCallback(() => {
    if (timer.current != null) window.clearTimeout(timer.current)
    timer.current = null
    setBanner(null)
  }, [])

  const showBanner = useCallback((text: string, ms: number) => {
    if (timer.current != null) window.clearTimeout(timer.current)
    const id = crypto.randomUUID()
    setBanner({ id, text })
    const duration = Number.isFinite(ms) && ms > 0 ? ms : 5000
    timer.current = window.setTimeout(() => {
      setBanner((current) => (current?.id === id ? null : current))
      timer.current = null
    }, duration)
  }, [])

  const value = useMemo(
    () => ({ banner, showBanner, dismiss }),
    [banner, showBanner, dismiss],
  )

  return <BannerContext.Provider value={value}>{children}</BannerContext.Provider>
}

export function useBanner() {
  const value = useContext(BannerContext)
  if (!value) throw new Error('useBanner must be used within BannerProvider')
  return value
}
