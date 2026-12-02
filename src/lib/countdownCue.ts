let audio: AudioContext | null = null
let unlocked = false

function audioContext() {
  const Ctor = window.AudioContext ?? (window as Window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
  if (!Ctor) return null
  audio ??= new Ctor()
  return audio
}

function playThroughSpeaker() {
  const session = (navigator as Navigator & { audioSession?: { type: string } }).audioSession
  if (session) session.type = 'playback'
}

export function armCountdownCue() {
  const context = audioContext()
  if (!context) return
  playThroughSpeaker()
  if (context.state === 'suspended') void context.resume()
  if (unlocked) return
  const buffer = context.createBuffer(1, 1, context.sampleRate)
  const source = context.createBufferSource()
  source.buffer = buffer
  source.connect(context.destination)
  source.start()
  unlocked = true
}

function prepare() {
  const context = audioContext()
  if (!context) return null
  playThroughSpeaker()
  if (context.state === 'suspended') void context.resume()
  return context
}

export function countdownCue() {
  if (typeof navigator.vibrate === 'function') navigator.vibrate(12)
  const context = prepare()
  if (!context) return
  const now = context.currentTime
  const osc = context.createOscillator()
  const gain = context.createGain()
  osc.type = 'sine'
  osc.frequency.setValueAtTime(880, now)
  osc.frequency.exponentialRampToValueAtTime(440, now + 0.05)
  gain.gain.setValueAtTime(0.0001, now)
  gain.gain.exponentialRampToValueAtTime(0.2, now + 0.006)
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.07)
  osc.connect(gain)
  gain.connect(context.destination)
  osc.start(now)
  osc.stop(now + 0.08)
}

export function bellDing() {
  if (typeof navigator.vibrate === 'function') navigator.vibrate(18)
  const context = prepare()
  if (!context) return
  const now = context.currentTime
  const partials = [
    { freq: 880, level: 0.16, decay: 0.95 },
    { freq: 1320, level: 0.07, decay: 0.75 },
    { freq: 1760, level: 0.035, decay: 0.5 },
  ]
  for (const partial of partials) {
    const osc = context.createOscillator()
    const gain = context.createGain()
    osc.type = 'sine'
    osc.frequency.value = partial.freq
    gain.gain.setValueAtTime(0.0001, now)
    gain.gain.exponentialRampToValueAtTime(partial.level, now + 0.012)
    gain.gain.exponentialRampToValueAtTime(0.0001, now + partial.decay)
    osc.connect(gain)
    gain.connect(context.destination)
    osc.start(now)
    osc.stop(now + partial.decay)
  }
}

export function cueForSecond(second: number) {
  if (second === 1) bellDing()
  else countdownCue()
}

export function listenForCueUnlock() {
  const arm = () => armCountdownCue()
  window.addEventListener('pointerdown', arm, { capture: true })
  window.addEventListener('touchend', arm, { capture: true })
  return () => {
    window.removeEventListener('pointerdown', arm, { capture: true })
    window.removeEventListener('touchend', arm, { capture: true })
  }
}
