import { useEffect, useState } from 'react'
import { useContent } from '../content/ContentContext.tsx'
import { Editable } from '../edit/Editable.tsx'
import { useEditMode } from '../edit/EditModeContext.tsx'
import { useNav } from '../nav/NavContext.tsx'
import { Screen } from '../components/Screen.tsx'
import { Wordmark } from '../shell/Wordmark.tsx'

export function Splash() {
  const { content } = useContent()
  const { editing } = useEditMode()
  const { setScreen } = useNav()
  const [line, setLine] = useState(0)
  const lines = content.splash.loadingLines.length

  useEffect(() => {
    if (editing || lines === 0) return
    const id = window.setInterval(() => setLine((current) => (current + 1) % lines), 1400)
    return () => window.clearInterval(id)
  }, [editing, lines])

  useEffect(() => {
    if (editing) return
    const id = window.setTimeout(() => setScreen('promise'), 4200)
    return () => window.clearTimeout(id)
  }, [editing, setScreen])

  return (
    <Screen className="screen-center">
      <button type="button" className="splash-hit" onClick={() => { if (!editing) setScreen('promise') }}>
        <Wordmark size="hero" />
        {lines > 0 ? (
          <Editable path={`splash.loadingLines.${line}`} as="p" className="splash-line" />
        ) : null}
      </button>
    </Screen>
  )
}
