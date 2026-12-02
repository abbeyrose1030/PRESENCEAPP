import { useMemo, useRef, useState } from 'react'
import { useContent } from '../content/ContentContext.tsx'
import { Copy } from '../edit/Copy.tsx'
import { Editable } from '../edit/Editable.tsx'
import { useNav } from '../nav/NavContext.tsx'
import { quietInput } from '../edit/inputProps.ts'
import { Action, Screen } from '../components/Screen.tsx'
import { Wordmark } from '../shell/Wordmark.tsx'

export function Debrief() {
  const { content, setPath } = useContent()
  const { setScreen } = useNav()
  const questions = content.debrief.questions
  const queue = useMemo(() => pickThree(content.session.debriefCount, questions.length), [content.session.debriefCount, questions.length])
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState<string[]>(['', '', ''])
  const [done, setDone] = useState(false)
  const applied = useRef(false)
  const slip = (content.session.debriefCount + 1) % Math.max(1, content.debrief.slipEvery) === 0
  const question = queue[step] ?? 0

  const next = () => {
    const stored = [...content.session.debriefAnswers]
    stored[step] = answers[step] ?? ''
    setPath('session.debriefAnswers', stored)
    if (step < 2) {
      setStep(step + 1)
      return
    }
    if (!applied.current) {
      applied.current = true
      setPath('live.score', Math.min(100, content.live.score + content.debrief.gain))
      setPath('session.debriefCount', content.session.debriefCount + 1)
    }
    setDone(true)
  }

  return (
    <Screen className="screen-center">
      <Wordmark size="quiet" />
      {done ? (
        <>
          <Copy path="debrief.gainLabel" vars={{ gain: content.debrief.gain }} as="p" className="gain" />
          <Editable path={slip ? 'debrief.slip' : 'debrief.thanks'} as="p" className="lede" />
          <Action path="chrome.continue" onClick={() => setScreen('today')} />
        </>
      ) : (
        <>
          <Editable path={`debrief.questions.${question}`} as="h1" className="display" />
          <textarea
            className="answer"
            rows={3}
            placeholder={content.debrief.placeholder}
            value={answers[step] ?? ''}
            {...quietInput}
            onChange={(event) => {
              const nextAnswers = [...answers]
              nextAnswers[step] = event.target.value
              setAnswers(nextAnswers)
            }}
          />
          <Action path="debrief.continue" onClick={next} />
        </>
      )}
    </Screen>
  )
}

function pickThree(count: number, length: number) {
  if (length === 0) return [0, 0, 0]
  const start = (count * 3) % length
  return [0, 1, 2].map((offset) => (start + offset) % length)
}
