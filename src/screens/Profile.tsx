import { useContent } from '../content/ContentContext.tsx'
import { Copy } from '../edit/Copy.tsx'
import { Editable } from '../edit/Editable.tsx'
import { useNav } from '../nav/NavContext.tsx'
import { Back, Screen } from '../components/Screen.tsx'

export function Profile() {
  const { content } = useContent()
  const { setScreen } = useNav()

  return (
    <Screen>
      <Back onClick={() => setScreen('you')} />
      <Editable path="profile.header" as="h1" className="display" />
      <Editable path="profile.readout" as="p" className="lede" multiline />
      <Copy path="profile.fidelityLine" vars={{ fidelity: content.live.modelFidelity.toFixed(1) }} as="p" className="label" />
    </Screen>
  )
}
