import { createContext, useCallback, useContext, useMemo, useRef, useState, type ReactNode } from 'react'
import { defaultContent } from './defaults.ts'
import { setAt } from './paths.ts'
import { clearContent, loadContent, saveContent } from './storage.ts'
import type { Content } from './types.ts'

type ContentContextValue = {
  content: Content
  setPath: (path: string, value: unknown) => void
  replace: (next: Content) => void
  reset: () => void
}

const ContentContext = createContext<ContentContextValue | null>(null)

export function ContentProvider({ children }: { children: ReactNode }) {
  const [content, setContent] = useState(loadContent)
  const ref = useRef(content)

  const commit = useCallback((next: Content) => {
    ref.current = next
    saveContent(next)
    setContent(next)
  }, [])

  const setPath = useCallback(
    (path: string, value: unknown) => {
      commit(setAt(ref.current, path, value) as Content)
    },
    [commit],
  )

  const replace = useCallback(
    (next: Content) => {
      commit(next)
    },
    [commit],
  )

  const reset = useCallback(() => {
    clearContent()
    const next = structuredClone(defaultContent)
    ref.current = next
    setContent(next)
  }, [])

  const value = useMemo(
    () => ({ content, setPath, replace, reset }),
    [content, setPath, replace, reset],
  )

  return <ContentContext.Provider value={value}>{children}</ContentContext.Provider>
}

export function useContent() {
  const value = useContext(ContentContext)
  if (!value) throw new Error('useContent must be used within ContentProvider')
  return value
}
