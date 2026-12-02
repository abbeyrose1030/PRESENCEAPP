import { NotificationBanner } from '../components/NotificationBanner.tsx'
import { TabBar } from '../components/TabBar.tsx'
import { useContent } from '../content/ContentContext.tsx'
import { EditSheet } from '../edit/EditSheet.tsx'
import { EditToolbar } from '../edit/EditToolbar.tsx'
import { useEditMode } from '../edit/EditModeContext.tsx'
import { useNav } from '../nav/NavContext.tsx'
import { ScreenView } from '../screens/index.tsx'
import { useKeyboardInset } from './useKeyboardInset.ts'

const tabScreens = new Set(['today', 'absence', 'circle', 'you'])

export function Shell() {
  const { content } = useContent()
  const { screen } = useNav()
  const { editing } = useEditMode()
  useKeyboardInset()

  const known = content.screens.some((item) => item.id === screen)
  const active = known ? screen : content.session.onboardingComplete ? 'today' : 'splash'

  return (
    <div className="shell" data-screen={active} data-editing={editing ? 'true' : undefined}>
      <div className="screen-slot" key={active}>
        <ScreenView id={active} />
      </div>
      {tabScreens.has(active) ? <TabBar /> : null}
      <NotificationBanner />
      <EditToolbar />
      <EditSheet />
    </div>
  )
}
