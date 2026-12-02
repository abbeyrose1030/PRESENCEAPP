import { createContext, useContext, useMemo, useState, type ReactNode } from 'react'
import { useContent } from '../content/ContentContext.tsx'

type NavValue = {
  screen: string
  setScreen: (id: string) => void
}

const NavContext = createContext<NavValue | null>(null)

export function NavProvider({ children }: { children: ReactNode }) {
  const { content } = useContent()
  const [screen, setScreen] = useState(() =>
    content.session.onboardingComplete ? 'today' : (content.screens[0]?.id ?? 'splash'),
  )
  const value = useMemo(() => ({ screen, setScreen }), [screen])
  return <NavContext.Provider value={value}>{children}</NavContext.Provider>
}

export function useNav() {
  const value = useContext(NavContext)
  if (!value) throw new Error('useNav must be used within NavProvider')
  return value
}
