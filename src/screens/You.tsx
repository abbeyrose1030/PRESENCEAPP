import { Editable } from '../edit/Editable.tsx'
import { useNav } from '../nav/NavContext.tsx'
import { Screen } from '../components/Screen.tsx'
import { Wordmark } from '../shell/Wordmark.tsx'

export function You() {
  const { setScreen } = useNav()

  return (
    <Screen tabs className="screen-center">
      <Wordmark size="quiet" />
      <Editable path="meta.userName" as="p" className="greeting" />
      <div className="menu">
        <Editable path="you.weekly" as="button" className="menu-row press" onClick={() => setScreen('report')} />
        <Editable path="you.profile" as="button" className="menu-row press" onClick={() => setScreen('profile')} />
        <Editable path="you.settings" as="button" className="menu-row press" onClick={() => setScreen('settings')} />
      </div>
    </Screen>
  )
}
