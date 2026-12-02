// Lines Edit Mode can touch before a screen component exists.
// Each screen will replace this probe and keep reading the same paths.
const screenPreview: Record<string, string> = {
  splash: 'splash.loadingLines.0',
  promise: 'promise.cards.0.title',
  permissions: 'permissions.footer',
  baseline: 'baseline.steps.0.instruction',
  consent: 'consent.headline',
  today: 'today.greeting',
  score: 'live.bestMoment',
  absence: 'absence.intro',
  'absence-active': 'absence.inProgress',
  debrief: 'debrief.questions.0',
  circle: 'circle.header',
  report: 'weekly.line',
  profile: 'profile.readout',
  you: 'meta.userName',
  settings: 'settings.deleteConfirm',
}

export function previewPath(screenId: string) {
  return screenPreview[screenId]
}
