export function asClock(seconds: number) {
  const safe = Math.max(0, Math.round(seconds))
  const minutes = Math.floor(safe / 60)
  const remain = safe % 60
  return `${minutes}:${String(remain).padStart(2, '0')}`
}
