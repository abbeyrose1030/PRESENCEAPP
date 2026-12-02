import { useEffect, useRef } from 'react'
import { useContent } from '../content/ContentContext.tsx'
import { getAt } from '../content/paths.ts'
import { useEditMode } from './EditModeContext.tsx'
import { quietInput } from './inputProps.ts'

export function EditSheet() {
  const { content, setPath } = useContent()
  const { editing, target, closeEditor } = useEditMode()
  const textRef = useRef<HTMLInputElement>(null)
  const areaRef = useRef<HTMLTextAreaElement>(null)
  const numberRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (!target) return
    const node = areaRef.current ?? textRef.current ?? numberRef.current
    node?.focus()
    if (node) {
      const length = node.value.length
      node.setSelectionRange(length, length)
    }
  }, [target])

  useEffect(() => {
    if (!target) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeEditor()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [target, closeEditor])

  if (!editing || !target) return null

  const value = getAt(content, target.path)
  const long = target.multiline || (typeof value === 'string' && (value.length > 80 || value.includes('\n')))

  return (
    <>
      <div className="sheet-backdrop" onClick={closeEditor} />
      <div className="edit-sheet" role="dialog" aria-label={target.path}>
        <p className="sheet-path">{target.path}</p>
        {typeof value === 'string' && long ? (
          <textarea
            ref={areaRef}
            rows={5}
            value={value}
            {...quietInput}
            onChange={(event) => setPath(target.path, event.target.value)}
          />
        ) : null}
        {typeof value === 'string' && !long ? (
          <input
            ref={textRef}
            type="text"
            value={value}
            {...quietInput}
            onChange={(event) => setPath(target.path, event.target.value)}
            onKeyDown={(event) => {
              if (event.key === 'Enter') closeEditor()
            }}
          />
        ) : null}
        {typeof value === 'number' ? (
          <input
            ref={numberRef}
            type="number"
            step="any"
            value={value}
            {...quietInput}
            onChange={(event) => {
              const next = Number(event.target.value)
              if (Number.isFinite(next)) setPath(target.path, next)
            }}
          />
        ) : null}
        {typeof value === 'boolean' ? (
          <label className="check-row">
            <span>{target.path}</span>
            <input
              type="checkbox"
              checked={value}
              onChange={(event) => setPath(target.path, event.target.checked)}
            />
          </label>
        ) : null}
        {typeof value !== 'string' && typeof value !== 'number' && typeof value !== 'boolean' ? (
          <p className="hint">{content.editor.notText}</p>
        ) : null}
        <button type="button" className="metal sheet-done" onClick={closeEditor}>
          {content.editor.done}
        </button>
      </div>
    </>
  )
}
