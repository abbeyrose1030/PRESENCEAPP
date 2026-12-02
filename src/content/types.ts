export type CircleMember = {
  id: string
  name: string
  score: number
  status: string
  locked: boolean
  fidelity?: number
}

export type Tier = {
  id: string
  min: number
  max: number
  name: string
  line: string
}

export type Signal = {
  id: string
  label: string
  claim: string
  weight: number
}

export type ScreenRef = {
  id: string
  label: string
}

export type Content = {
  meta: {
    version: number
    appName: string
    byline: string
    oneLiner: string
    userName: string
    city: string
  }
  live: {
    score: number
    tierOverride: string
    streak: number
    globalRank: number
    modelFidelity: number
    absenceSeconds: number
    signals: Record<string, number>
    bestMoment: string
    rankLine: string
    rankSlip: string
    timeline: number[]
  }
  tiers: Tier[]
  signals: Signal[]
  splash: {
    loadingLines: string[]
  }
  promise: {
    cards: Array<{ title: string; body: string }>
    begin: string
  }
  permissions: {
    items: Array<{ id: string; title: string; body: string; allowed: boolean }>
    footer: string
    allowAll: string
    customize: string
    allow: string
    allowed: string
  }
  baseline: {
    steps: Array<{ instruction: string; seconds: number }>
    complete: string
    calibrating: string
  }
  consent: {
    headline: string
    body: string
    button: string
    clauses: string[]
  }
  today: {
    greetings: string[]
    greeting: string
    empty: string
    beginAbsence: string
    joiner: string
  }
  scoreDetail: {
    streakLabel: string
    streakUnit: string
    rankLabel: string
    bestLabel: string
    fidelityLabel: string
    timelineLabel: string
    deployTitle: string
    deployButton: string
    deployResult: string
    logTitle: string
    logLines: string[]
  }
  absence: {
    intro: string
    inProgress: string
    early: string
    complete: string
    reverseLine: string
    motionPrompt: string
    motionFallback: string
  }
  debrief: {
    questions: string[]
    placeholder: string
    continue: string
    gain: number
    gainLabel: string
    thanks: string
    slip: string
    slipEvery: number
  }
  notifications: {
    items: Array<{ id: string; text: string }>
  }
  circle: {
    header: string
    nudge: string
    sent: string
    lowScore: string
    members: CircleMember[]
  }
  weekly: {
    line: string
    rank: string
    mark: string
    tag: string
    save: string
    weekScore: number
    weekRank: number
  }
  profile: {
    header: string
    readout: string
    fidelityLine: string
  }
  you: {
    weekly: string
    profile: string
    settings: string
  }
  settings: {
    title: string
    notifications: string
    notificationsOn: boolean
    frequencyLabel: string
    frequencies: string[]
    frequency: string
    goalLabel: string
    goal: number
    visibilityLabel: string
    visibilityOn: boolean
    locked: Array<{ id: string; label: string; value: string }>
    standIn: string
    delete: string
    deleteConfirm: string
    cancel: string
  }
  tabs: {
    today: string
    absence: string
    circle: string
    you: string
  }
  chrome: {
    back: string
    continue: string
  }
  screens: ScreenRef[]
  session: {
    onboardingComplete: boolean
    debriefAnswers: string[]
    debriefCount: number
  }
  editor: {
    title: string
    hide: string
    exit: string
    done: string
    now: string
    bannerMs: number
    longPressMs: number
    score: string
    signals: string
    tier: string
    tierAuto: string
    streak: string
    rank: string
    fidelity: string
    absenceLength: string
    seconds: string
    circle: string
    add: string
    remove: string
    name: string
    status: string
    up: string
    down: string
    notification: string
    custom: string
    customPlaceholder: string
    trigger: string
    triggerHint: string
    jump: string
    export: string
    import: string
    reset: string
    resetConfirm: string
    importError: string
    exportFile: string
    newFriend: string
    newStatus: string
    onboarding: string
    copy: string
    notText: string
  }
}
