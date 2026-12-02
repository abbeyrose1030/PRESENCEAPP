import { useEffect, useState } from 'react'
import { activeTier } from '../lib/presence.ts'
import { useContent } from '../content/ContentContext.tsx'
import { Editable } from '../edit/Editable.tsx'

type ScoreRingProps = {
  onActivate?: () => void
}

export function ScoreRing({ onActivate }: ScoreRingProps) {
  const { content } = useContent()
  const { tier, index } = activeTier(content)
  const score = Math.max(0, Math.min(100, content.live.score))
  const [drawn, setDrawn] = useState(0)

  useEffect(() => {
    const id = window.requestAnimationFrame(() => setDrawn(score))
    return () => window.cancelAnimationFrame(id)
  }, [score])

  const size = 300
  const stroke = 14
  const radius = (size - stroke) / 2
  const circ = 2 * Math.PI * radius
  const dash = circ * (1 - drawn / 100)

  return (
    <button type="button" className="ring-hit press" onClick={onActivate} style={{ width: size, height: size }}>
      <svg className="ring" viewBox={`0 0 ${size} ${size}`} width={size} height={size} aria-hidden="true">
        <defs>
          <linearGradient id="ring-metal" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#fcfcfd" />
            <stop offset="42%" stopColor="#c4c9d0" />
            <stop offset="70%" stopColor="#f4f5f7" />
            <stop offset="100%" stopColor="#8e959e" />
          </linearGradient>
        </defs>
        <circle className="ring-track" cx={size / 2} cy={size / 2} r={radius} />
        <circle
          className="ring-value"
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="url(#ring-metal)"
          strokeDasharray={circ}
          strokeDashoffset={dash}
        />
      </svg>
      <span className="ring-center">
        <Editable path="live.score" as="span" className="ring-score" />
        {tier ? <Editable path={`tiers.${index}.name`} as="span" className="ring-tier" /> : null}
      </span>
    </button>
  )
}
