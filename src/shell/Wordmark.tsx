import { useEffect, useState } from 'react'
import { useContent } from '../content/ContentContext.tsx'
import { Editable } from '../edit/Editable.tsx'
import { useEditMode } from '../edit/EditModeContext.tsx'
import { useLongPress } from '../edit/useLongPress.ts'
import { cx } from '../lib/cx.ts'

type WordmarkProps = {
  size?: 'hero' | 'quiet'
  tone?: 'paper' | 'ink'
}

export function Wordmark({ size = 'hero', tone = 'paper' }: WordmarkProps) {
  const { content } = useContent()
  const { toggle } = useEditMode()
  const press = useLongPress(toggle, content.editor.longPressMs)
  const [pulse, setPulse] = useState(true)

  useEffect(() => {
    if (size !== 'hero') return
    const id = window.setTimeout(() => setPulse(false), 2600)
    return () => window.clearTimeout(id)
  }, [size])

  return (
    <div
      className={cx('lockup', size === 'quiet' && 'lockup-quiet', tone === 'ink' && 'lockup-ink', pulse && size === 'hero' && 'lockup-pulse')}
      data-wordmark=""
      {...press}
    >
      <Editable path="meta.appName" as="div" className="wordmark" />
      {size === 'hero' ? <Editable path="meta.byline" as="div" className="byline" /> : null}
    </div>
  )
}
