import { useContent } from '../content/ContentContext.tsx'
import { getAt } from '../content/paths.ts'
import { formatCopy } from '../content/format.ts'
import { Editable } from './Editable.tsx'
import { useEditMode } from './EditModeContext.tsx'
import { cx } from '../lib/cx.ts'

type Tag = 'div' | 'p' | 'span' | 'h1' | 'h2' | 'button'

type CopyProps = {
  path: string
  vars?: Record<string, string | number>
  as?: Tag
  className?: string
  multiline?: boolean
  onClick?: () => void
}

export function Copy({ path, vars, as = 'span', className, multiline, onClick }: CopyProps) {
  const { content } = useContent()
  const { editing } = useEditMode()
  const raw = getAt(content, path)
  const text = raw == null ? '' : String(raw)

  if (editing || !vars) {
    return <Editable path={path} as={as} className={className} multiline={multiline} onClick={onClick} />
  }

  if (as === 'button') {
    return (
      <button type="button" className={className} onClick={onClick}>
        {formatCopy(text, vars)}
      </button>
    )
  }

  const Tag = as
  return <Tag className={cx(className)}>{formatCopy(text, vars)}</Tag>
}
