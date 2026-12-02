import type { Content, Tier } from '../content/types.ts'

export function activeTier(content: Content): { tier: Tier; index: number } {
  const override = content.tiers.findIndex((tier) => tier.id === content.live.tierOverride)
  if (override >= 0) {
    const tier = content.tiers[override]
    if (tier) return { tier, index: override }
  }
  const score = content.live.score
  const found = content.tiers.findIndex((tier) => score >= tier.min && score <= tier.max)
  const index = found >= 0 ? found : Math.max(0, content.tiers.length - 1)
  const tier = content.tiers[index]
  return { tier: tier ?? { id: 'present', min: 0, max: 100, name: '', line: '' }, index }
}

export function asClock(total: number) {
  const safe = Math.max(0, Math.round(total))
  const minutes = Math.floor(safe / 60)
  const seconds = safe % 60
  return `${minutes}:${String(seconds).padStart(2, '0')}`
}
