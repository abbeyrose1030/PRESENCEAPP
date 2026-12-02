import { Splash } from './Splash.tsx'
import { Promise } from './Promise.tsx'
import { Permissions } from './Permissions.tsx'
import { Baseline } from './Baseline.tsx'
import { Consent } from './Consent.tsx'
import { Today } from './Today.tsx'
import { ScoreDetail } from './ScoreDetail.tsx'
import { Absence } from './Absence.tsx'
import { AbsenceActive } from './AbsenceActive.tsx'
import { Debrief } from './Debrief.tsx'
import { Circle } from './Circle.tsx'
import { You } from './You.tsx'
import { Profile } from './Profile.tsx'
import { Settings } from './Settings.tsx'
import { WeeklyReport } from './WeeklyReport.tsx'

export function ScreenView({ id }: { id: string }) {
  switch (id) {
    case 'splash':
      return <Splash />
    case 'promise':
      return <Promise />
    case 'permissions':
      return <Permissions />
    case 'baseline':
      return <Baseline />
    case 'consent':
      return <Consent />
    case 'today':
      return <Today />
    case 'score':
      return <ScoreDetail />
    case 'absence':
      return <Absence />
    case 'absence-active':
      return <AbsenceActive />
    case 'debrief':
      return <Debrief />
    case 'circle':
      return <Circle />
    case 'you':
      return <You />
    case 'profile':
      return <Profile />
    case 'settings':
      return <Settings />
    case 'report':
      return <WeeklyReport />
    default:
      return <Today />
  }
}
