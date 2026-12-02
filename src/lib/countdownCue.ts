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

export function countdownCue() {
  if (typeof navigator.vibrate === 'function') navigator.vibrate(12)
  const context = audioContext()
  if (!context) return
  playThroughSpeaker()
  if (context.state === 'suspended') void context.resume()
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

export function listenForCueUnlock() {
  const arm = () => armCountdownCue()
  window.addEventListener('pointerdown', arm, { capture: true })
  window.addEventListener('touchend', arm, { capture: true })
  return () => {
    window.removeEventListener('pointerdown', arm, { capture: true })
    window.removeEventListener('touchend', arm, { capture: true })
  }
}
