import { BannerProvider } from './edit/BannerContext.tsx'
import { ContentProvider } from './content/ContentContext.tsx'
import { EditModeProvider } from './edit/EditModeContext.tsx'
import { NavProvider } from './nav/NavContext.tsx'
import { Shell } from './shell/Shell.tsx'

export default function App() {
  return (
    <ContentProvider>
      <NavProvider>
        <BannerProvider>
          <EditModeProvider>
            <Shell />
          </EditModeProvider>
        </BannerProvider>
      </NavProvider>
    </ContentProvider>
  )
}
