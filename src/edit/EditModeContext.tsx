import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'

export type EditorTarget = {
  path: string
  multiline: boolean
}

type EditModeValue = {
  editing: boolean
  target: EditorTarget | null
  toggle: () => void
  openEditor: (path: string, multiline?: boolean) => void
  closeEditor: () => void
}

const EditModeContext = createContext<EditModeValue | null>(null)

export function EditModeProvider({ children }: { children: ReactNode }) {
  const [editing, setEditing] = useState(false)
  const [target, setTarget] = useState<EditorTarget | null>(null)

  const toggle = useCallback(() => {
    setEditing((current) => !current)
    setTarget(null)
  }, [])

  const openEditor = useCallback((path: string, multiline = false) => {
    setTarget({ path, multiline })
  }, [])

  const closeEditor = useCallback(() => {
    setTarget(null)
  }, [])

  useEffect(() => {
    if (editing) document.documentElement.dataset.editing = 'true'
    else delete document.documentElement.dataset.editing
    return () => {
      delete document.documentElement.dataset.editing
    }
  }, [editing])

  const value = useMemo(
    () => ({ editing, target, toggle, openEditor, closeEditor }),
    [editing, target, toggle, openEditor, closeEditor],
  )

  return <EditModeContext.Provider value={value}>{children}</EditModeContext.Provider>
}

export function useEditMode() {
  const value = useContext(EditModeContext)
  if (!value) throw new Error('useEditMode must be used within EditModeProvider')
  return value
}
