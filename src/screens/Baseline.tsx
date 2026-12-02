import { useEffect, useRef, useState } from 'react'
import { useContent } from '../content/ContentContext.tsx'
import { Editable } from '../edit/Editable.tsx'
import { useEditMode } from '../edit/EditModeContext.tsx'
import { useNav } from '../nav/NavContext.tsx'
import { Action, Screen } from '../components/Screen.tsx'
import { cueForSecond } from '../lib/countdownCue.ts'
import { Wordmark } from '../shell/Wordmark.tsx'

export function Baseline() {
  const { content } = useContent()
  const { editing } = useEditMode()
  const { setScreen } = useNav()
  const steps = content.baseline.steps
  const [step, setStep] = useState(0)
  const [left, setLeft] = useState(steps[0]?.seconds ?? 0)
  const budget = steps[step]?.seconds ?? 0
  const shown = Math.min(left, budget)
  const done = step >= steps.length
  const cueRef = useRef(-1)

  if (!editing && !done && shown <= 0) {
    const next = step + 1
    setStep(next)
    setLeft(steps[next]?.seconds ?? 0)
  }

  useEffect(() => {
    if (editing || done) return
    const id = window.setInterval(() => {
      setLeft((current) => {
        const next = Math.max(0, Math.min(current, budget) - 1)
        if (cueRef.current !== next) {
          cueRef.current = next
          cueForSecond(next)
        }
        return next
      })
    }, 1000)
    return () => window.clearInterval(id)
  }, [editing, done, budget])

  return (
    <Screen className="screen-center">
      <Wordmark size="quiet" />
      {done ? (
        <>
          <Editable path="baseline.complete" as="h1" className="display" />
          <Action path="chrome.continue" onClick={() => setScreen('consent')} />
        </>
      ) : (
        <>
          <Editable path="baseline.calibrating" as="p" className="label" />
          <p className="countdown">{shown}</p>
          <Editable path={`baseline.steps.${step}.instruction`} as="h1" className="display" />
        </>
      )}
    </Screen>
  )
}
