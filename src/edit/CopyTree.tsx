import type { ReactNode } from 'react'
import { useContent } from '../content/ContentContext.tsx'
import { isRecord } from '../content/paths.ts'
import { quietInput } from './inputProps.ts'

export function CopyTree() {
  const { content } = useContent()
  return (
    <div className="copy-tree">
      {Object.entries(content).map(([key, value]) => (
        <NodeView key={key} node={value} path={key} />
      ))}
    </div>
  )
}

function NodeView({ node, path }: { node: unknown; path: string }) {
  if (typeof node === 'string' || typeof node === 'number' || typeof node === 'boolean') {
    return <Leaf path={path} value={node} />
  }
  if (Array.isArray(node)) {
    return (
      <Branch label={leafLabel(path)} path={path}>
        {node.map((item, index) => (
          <NodeView key={`${path}.${index}`} node={item} path={`${path}.${index}`} />
        ))}
      </Branch>
    )
  }
  if (isRecord(node)) {
    return (
      <Branch label={summaryFor(node, path)} path={path}>
        {Object.entries(node).map(([key, value]) => (
          <NodeView key={`${path}.${key}`} node={value} path={`${path}.${key}`} />
        ))}
      </Branch>
    )
  }
  return null
}

function Branch({ label, path, children }: { label: string; path: string; children: ReactNode }) {
  return (
    <details className="tree-branch" data-path={path}>
      <summary>{label}</summary>
      <div className="tree-children">{children}</div>
    </details>
  )
}

function Leaf({ path, value }: { path: string; value: string | number | boolean }) {
  const { setPath } = useContent()
  const label = leafLabel(path)

  if (typeof value === 'boolean') {
    return (
      <label className="leaf check-row">
        <span className="leaf-label">{label}</span>
        <input type="checkbox" checked={value} onChange={(event) => setPath(path, event.target.checked)} />
      </label>
    )
  }

  if (typeof value === 'number') {
    return (
      <label className="leaf">
        <span className="leaf-label">{label}</span>
        <input
          type="number"
          step="any"
          value={value}
          {...quietInput}
          onChange={(event) => {
            const next = Number(event.target.value)
            if (Number.isFinite(next)) setPath(path, next)
          }}
        />
      </label>
    )
  }

  const long = value.length > 56 || value.includes('\n')
  return (
    <label className="leaf">
      <span className="leaf-label">{label}</span>
      {long ? (
        <textarea rows={3} value={value} {...quietInput} onChange={(event) => setPath(path, event.target.value)} />
      ) : (
        <input type="text" value={value} {...quietInput} onChange={(event) => setPath(path, event.target.value)} />
      )}
    </label>
  )
}

function leafLabel(path: string) {
  const parts = path.split('.')
  const last = parts[parts.length - 1] ?? path
  if (/^\d+$/.test(last) && parts.length > 1) return parts.slice(-2).join('.')
  return last
}

function summaryFor(node: Record<string, unknown>, path: string) {
  for (const key of ['label', 'name', 'title', 'id']) {
    const value = node[key]
    if (typeof value === 'string' && value.trim()) return value
  }
  return leafLabel(path)
}
