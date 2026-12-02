import { useContent } from '../content/ContentContext.tsx'
import { Editable } from '../edit/Editable.tsx'
import { useNav } from '../nav/NavContext.tsx'
import { Action, Screen } from '../components/Screen.tsx'
import { Wordmark } from '../shell/Wordmark.tsx'

export function Consent() {
  const { content, setPath } = useContent()
  const { setScreen } = useNav()

  const agree = () => {
    setPath('session.onboardingComplete', true)
    setScreen('today')
  }

  return (
    <Screen>
      <Wordmark size="quiet" />
      <Editable path="consent.headline" as="h1" className="display" />
      <Editable path="consent.body" as="p" className="lede" />
      <div className="clauses">
        {content.consent.clauses.map((_, index) => (
          <Editable key={index} path={`consent.clauses.${index}`} as="p" className="clause" multiline />
        ))}
      </div>
      <Action path="consent.button" onClick={agree} />
    </Screen>
  )
}
