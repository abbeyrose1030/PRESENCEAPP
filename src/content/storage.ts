import { defaultContent } from './defaults.ts'
import { isRecord, mergeContent } from './paths.ts'
import type { Content } from './types.ts'

const storageKey = 'presence.content.v1'

export function loadContent(): Content {
  const base = structuredClone(defaultContent)
  try {
    const raw = localStorage.getItem(storageKey)
    if (!raw) return base
    const parsed: unknown = JSON.parse(raw)
    return mergeContent(base, parsed) as Content
  } catch {
    return base
  }
}

export function saveContent(content: Content) {
  try {
    localStorage.setItem(storageKey, JSON.stringify(content))
  } catch {
    // Private mode and full storage both fail closed. The session still edits in memory.
  }
}

export function clearContent() {
  try {
    localStorage.removeItem(storageKey)
  } catch {
    // Nothing persisted, so a failed clear is already the reset state.
  }
}

export function acceptImport(value: unknown): Content | null {
  if (!isRecord(value)) return null
  if (!isRecord(value.meta) || !isRecord(value.live) || !Array.isArray(value.screens)) return null
  return mergeContent(structuredClone(defaultContent), value) as Content
}
