import { useState } from 'react'
import { quietInput } from './inputProps.ts'

type SliderFieldProps = {
  label: string
  value: number
  min: number
  max: number
  step: number
  suffix?: string
  display?: string
  onChange: (value: number) => void
}

export function SliderField({ label, value, min, max, step, suffix, display, onChange }: SliderFieldProps) {
  const [draft, setDraft] = useState<string | null>(null)

  const commit = (next: number) => {
    onChange(roundTo(clamp(next, min, max), step))
  }

  return (
    <label className="slider">
      <span className="slider-top">
        <span className="label">{label}</span>
        <span className="slider-value">
          <input
            className="slider-num"
            type="number"
            min={min}
            max={max}
            step={step}
            value={draft ?? String(value)}
            {...quietInput}
            onFocus={() => setDraft(String(value))}
            onBlur={() => setDraft(null)}
            onChange={(event) => {
              const raw = event.target.value
              setDraft(raw)
              if (raw.trim() === '' || raw === '-' || raw.endsWith('.')) return
              const next = Number(raw)
              if (Number.isFinite(next)) commit(next)
            }}
          />
          {suffix ? <span className="slider-suffix">{suffix}</span> : null}
        </span>
      </span>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={Number.isFinite(value) ? value : min}
        onChange={(event) => {
          setDraft(null)
          commit(Number(event.target.value))
        }}
      />
      {display ? <span className="slider-display">{display}</span> : null}
    </label>
  )
}

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value))
}

function roundTo(value: number, step: number) {
  const text = String(step)
  const dot = text.indexOf('.')
  const places = dot === -1 ? 0 : text.length - dot - 1
  const factor = 10 ** places
  return Math.round(value * factor) / factor
}
