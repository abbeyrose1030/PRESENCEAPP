let audio: AudioContext | null = null

function audioContext() {
  const Ctor = window.AudioContext ?? (window as Window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
  if (!Ctor) return null
  audio ??= new Ctor()
  return audio
}

export function armCountdownCue() {
  const context = audioContext()
  if (context?.state === 'suspended') void context.resume()
}

export function countdownCue() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  if (typeof navigator.vibrate === 'function') navigator.vibrate(12)
  const context = audioContext()
  if (!context) return
  if (context.state === 'suspended') void context.resume()
  const now = context.currentTime
  const duration = 0.03
  const frames = Math.max(1, Math.floor(context.sampleRate * duration))
  const buffer = context.createBuffer(1, frames, context.sampleRate)
  const data = buffer.getChannelData(0)
  for (let i = 0; i < frames; i += 1) {
    data[i] = (Math.random() * 2 - 1) * (1 - i / frames) ** 6
  }
  const noise = context.createBufferSource()
  noise.buffer = buffer
  const filter = context.createBiquadFilter()
  filter.type = 'highpass'
  filter.frequency.value = 1600
  const gain = context.createGain()
  gain.gain.setValueAtTime(0.05, now)
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration)
  noise.connect(filter)
  filter.connect(gain)
  gain.connect(context.destination)
  noise.start(now)
  noise.stop(now + duration)
}

export function listenForCueUnlock() {
  const arm = () => armCountdownCue()
  window.addEventListener('pointerdown', arm, { passive: true })
  return () => window.removeEventListener('pointerdown', arm)
}
