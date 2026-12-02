const blocked = new Set(['__proto__', 'prototype', 'constructor'])

export function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

export function getAt(root: unknown, path: string): unknown {
  let cursor: unknown = root
  for (const part of path.split('.')) {
    if (Array.isArray(cursor) || isRecord(cursor)) {
      cursor = (cursor as Record<string, unknown>)[part]
    } else {
      return undefined
    }
  }
  return cursor
}

export function setAt(root: unknown, path: string, value: unknown): unknown {
  const next = structuredClone(root)
  const parts = path.split('.').filter((part) => part.length > 0)
  if (parts.length === 0) return next

  let cursor: unknown = next
  for (let index = 0; index < parts.length - 1; index += 1) {
    if (!isRecord(cursor) && !Array.isArray(cursor)) return next
    const key = parts[index] ?? ''
    const current = (cursor as Record<string, unknown>)[key]
    if (current == null) {
      const created = /^\d+$/.test(parts[index + 1] ?? '') ? [] : {}
      ;(cursor as Record<string, unknown>)[key] = created
      cursor = created
    } else {
      cursor = current
    }
  }

  if (!isRecord(cursor) && !Array.isArray(cursor)) return next
  const last = parts[parts.length - 1] ?? ''
  ;(cursor as Record<string, unknown>)[last] = value
  return next
}

export function mergeContent(base: unknown, saved: unknown): unknown {
  if (Array.isArray(base)) return Array.isArray(saved) ? saved : base
  if (isRecord(base)) {
    const out: Record<string, unknown> = { ...base }
    if (isRecord(saved)) {
      for (const key of Object.keys(saved)) {
        if (blocked.has(key)) continue
        const incoming = saved[key]
        out[key] = key in base ? mergeContent(base[key], incoming) : incoming
      }
    }
    return out
  }
  return saved === undefined ? base : saved
}
