import { useRef, useState } from 'react'
import { useContent } from '../content/ContentContext.tsx'
import { Copy } from '../edit/Copy.tsx'
import { Editable } from '../edit/Editable.tsx'
import { useEditMode } from '../edit/EditModeContext.tsx'
import { useNav } from '../nav/NavContext.tsx'
import { activeTier } from '../lib/presence.ts'
import { Action, Screen } from '../components/Screen.tsx'
import { ScoreRing } from '../components/ScoreRing.tsx'
import { Wordmark } from '../shell/Wordmark.tsx'

export function Today() {
  const { content } = useContent()
  const { editing } = useEditMode()
  const { setScreen } = useNav()
  const { index } = activeTier(content)
  const taps = useRef(0)
  const timer = useRef<number | null>(null)
  const [log, setLog] = useState(false)

  const onRing = () => {
    if (editing) return
    taps.current += 1
    if (timer.current != null) window.clearTimeout(timer.current)
    if (taps.current >= 7) {
      taps.current = 0
      setLog(true)
      return
    }
    timer.current = window.setTimeout(() => {
      if (taps.current > 0) setScreen('score')
      taps.current = 0
    }, 380)
  }

  return (
    <Screen tabs className="screen-center">
      <Wordmark size="quiet" />
      <Copy path="today.greeting" vars={{ name: content.meta.userName }} as="p" className="greeting" />
      <ScoreRing onActivate={onRing} />
      <Editable path={`tiers.${index}.line`} as="p" className="lede" />
      {content.live.score === 0 ? <Editable path="today.empty" as="p" className="fine" /> : null}
      <Action path="today.beginAbsence" onClick={() => setScreen('absence-active')} />
      <div className="signals">
        {content.signals.map((signal, signalIndex) => {
          const value = content.live.signals[signal.id] ?? 0
          return (
            <div className="signal" key={signal.id}>
              <span className="signal-top">
                <Editable path={`signals.${signalIndex}.label`} as="span" className="label" />
                <span className="signal-value">{Math.round(value)}</span>
              </span>
              <span className="track">
                <span className="fill" style={{ width: `${Math.max(0, Math.min(100, value))}%` }} />
              </span>
            </div>
          )
        })}
      </div>
      {log ? (
        <button type="button" className="log" onClick={() => setLog(false)}>
          <Editable path="scoreDetail.logTitle" as="p" className="label" />
          {content.scoreDetail.logLines.map((_, line) => (
            <Editable key={line} path={`scoreDetail.logLines.${line}`} as="p" className="log-line" />
          ))}
        </button>
      ) : null}
    </Screen>
  )
}
