import { useEffect, useRef, useState } from 'react'
import { useContent } from '../content/ContentContext.tsx'
import { Copy } from '../edit/Copy.tsx'
import { Editable } from '../edit/Editable.tsx'
import { useEditMode } from '../edit/EditModeContext.tsx'
import { useNav } from '../nav/NavContext.tsx'
import { cueForSecond } from '../lib/countdownCue.ts'
import { asClock } from '../lib/presence.ts'
import { Screen } from '../components/Screen.tsx'
import { Wordmark } from '../shell/Wordmark.tsx'

type Phase = 'run' | 'early' | 'complete'

export function AbsenceActive() {
  const { content } = useContent()
  const { editing } = useEditMode()
  const { setScreen } = useNav()
  const [reversed] = useState(isReversedHour)
  const [left, setLeft] = useState(reversed ? 0 : content.live.absenceSeconds)
  const [phase, setPhase] = useState<Phase>('run')
  const [motion, setMotion] = useState(motionKind)
  const sawDown = useRef(false)
  const cueRef = useRef(-1)
  const needsMotion = motion === 'ask'
  const fallback = motion === 'none'

  if (!editing && !reversed && phase === 'run' && left <= 0) {
    setPhase('complete')
  }

  useEffect(() => {
    if (motion !== 'listen') return
    return watch(sawDown, () => setPhase('early'))
  }, [motion])

  useEffect(() => {
    if (editing || phase !== 'run') return
    const id = window.setInterval(() => {
      setLeft((current) => {
        const next = reversed ? current + 1 : Math.max(0, current - 1)
        if (cueRef.current !== next) {
          cueRef.current = next
          cueForSecond(next)
        }
        return next
      })
    }, 1000)
    return () => window.clearInterval(id)
  }, [editing, phase, reversed])

  useEffect(() => {
    if (phase === 'run') return
    const id = window.setTimeout(() => setScreen('debrief'), 1600)
    return () => window.clearTimeout(id)
  }, [phase, setScreen])

  const allowMotion = async () => {
    const ctor = DeviceOrientationEvent as unknown as { requestPermission?: () => Promise<string> }
    try {
      const result = await ctor.requestPermission?.()
      setMotion(result === 'granted' ? 'listen' : 'none')
    } catch {
      setMotion('none')
    }
  }

  const line = phase === 'early' ? 'absence.early' : phase === 'complete' ? 'absence.complete' : reversed ? 'absence.reverseLine' : 'absence.inProgress'

  return (
    <Screen tone="ink" className="screen-center">
      <Wordmark size="quiet" tone="ink" />
      <p className="countdown countdown-light">{asClock(left)}</p>
      {line === 'absence.inProgress' ? (
        <Copy path="absence.inProgress" vars={{ time: asClock(left) }} as="h1" className="display display-light" />
      ) : (
        <Editable path={line} as="h1" className="display display-light" />
      )}
      {phase === 'run' ? <Editable path="absence.intro" as="p" className="fine fine-light" /> : null}
      {needsMotion ? (
        <button type="button" className="metal action" onClick={() => void allowMotion()}>
          <Editable path="absence.motionPrompt" as="span" />
        </button>
      ) : null}
      {fallback ? <Editable path="absence.motionFallback" as="p" className="fine fine-light" /> : null}
    </Screen>
  )
}

function isReversedHour() {
  const now = new Date()
  return now.getHours() === 3 && now.getMinutes() === 33
}

function motionKind(): 'ask' | 'listen' | 'none' {
  if (!('DeviceOrientationEvent' in window)) return 'none'
  const ctor = DeviceOrientationEvent as unknown as { requestPermission?: () => Promise<string> }
  return typeof ctor.requestPermission === 'function' ? 'ask' : 'listen'
}

function watch(sawDown: { current: boolean }, onEarly: () => void) {
  const onTilt = (event: DeviceOrientationEvent) => {
    const beta = event.beta
    if (beta == null) return
    const down = Math.abs(beta) > 150
    if (down) sawDown.current = true
    else if (sawDown.current) onEarly()
  }
  window.addEventListener('deviceorientation', onTilt)
  return () => window.removeEventListener('deviceorientation', onTilt)
}
