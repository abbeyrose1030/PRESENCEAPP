import { useContent } from '../content/ContentContext.tsx'
import { Editable } from '../edit/Editable.tsx'
import { useNav } from '../nav/NavContext.tsx'
import { asClock } from '../lib/presence.ts'
import { Action, Screen } from '../components/Screen.tsx'
import { Wordmark } from '../shell/Wordmark.tsx'

export function Absence() {
  const { content } = useContent()
  const { setScreen } = useNav()

  return (
    <Screen tabs className="screen-center">
      <Wordmark size="quiet" />
      <p className="countdown">{asClock(content.live.absenceSeconds)}</p>
      <Editable path="absence.intro" as="h1" className="display" />
      <Editable path="absence.motionFallback" as="p" className="fine" />
      <Action path="today.beginAbsence" onClick={() => setScreen('absence-active')} />
    </Screen>
  )
}
