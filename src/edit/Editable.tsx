import type { MouseEvent } from 'react'
import { useContent } from '../content/ContentContext.tsx'
import { getAt } from '../content/paths.ts'
import { cx } from '../lib/cx.ts'
import { useEditMode } from './EditModeContext.tsx'

type EditableTag = 'div' | 'p' | 'span' | 'h1' | 'h2' | 'button'

type EditableProps = {
  path: string
  as?: EditableTag
  className?: string
  multiline?: boolean
  onClick?: () => void
}

export function Editable({ path, as = 'span', className, multiline = false, onClick }: EditableProps) {
  const { content } = useContent()
  const { editing, openEditor } = useEditMode()
  const value = getAt(content, path)
  const text = value == null ? '' : String(value)
  const classes = cx(editing && 'editable', className)

  const handleClick = (event: MouseEvent) => {
    if (editing) {
      event.preventDefault()
      event.stopPropagation()
      openEditor(path, multiline || text.length > 80)
      return
    }
    onClick?.()
  }

  if (as === 'button') {
    return (
      <button type="button" className={classes} onClick={handleClick}>
        {text}
      </button>
    )
  }

  const Tag = as
  return (
    <Tag className={classes} onClick={handleClick}>
      {text}
    </Tag>
  )
}
