import { useState } from 'react'
import { useContent } from '../content/ContentContext.tsx'
import { Copy } from '../edit/Copy.tsx'
import { Editable } from '../edit/Editable.tsx'
import { activeTier } from '../lib/presence.ts'
import { Back, Screen } from '../components/Screen.tsx'
import { ScoreRing } from '../components/ScoreRing.tsx'
import { useNav } from '../nav/NavContext.tsx'

export function ScoreDetail() {
  const { content } = useContent()
  const { setScreen } = useNav()
  const { index } = activeTier(content)
  const [deployed, setDeployed] = useState(false)
  const ready = content.live.score >= 100
  const rank = content.live.globalRank >= 99 ? content.live.rankSlip : null
  const peak = Math.max(1, ...content.live.timeline)

  if (ready) {
    return (
      <Screen className="screen-center">
        <Back onClick={() => setScreen('today')} />
        <Editable path="scoreDetail.deployTitle" as="h1" className="display" />
        <button type="button" className="metal action" onClick={() => setDeployed(true)}>
          <Editable path="scoreDetail.deployButton" as="span" />
        </button>
        {deployed ? <Editable path="scoreDetail.deployResult" as="p" className="lede" /> : null}
      </Screen>
    )
  }

  return (
    <Screen>
      <Back onClick={() => setScreen('today')} />
      <ScoreRing />
      <Editable path={`tiers.${index}.line`} as="p" className="lede" />
      <div className="signals">
        {content.signals.map((signal, signalIndex) => {
          const value = content.live.signals[signal.id] ?? 0
          return (
            <div className="signal" key={signal.id}>
              <span className="signal-top">
                <Editable path={`signals.${signalIndex}.label`} as="span" className="label" />
                <span className="signal-value">{signal.weight}</span>
              </span>
              <Editable path={`signals.${signalIndex}.claim`} as="p" className="fine" multiline />
              <span className="track">
                <span className="fill" style={{ width: `${Math.max(0, Math.min(100, value))}%` }} />
              </span>
            </div>
          )
        })}
      </div>
      <section className="block">
        <Editable path="scoreDetail.timelineLabel" as="p" className="label" />
        <div className="hours">
          {content.live.timeline.map((value, hour) => (
            <span key={hour} className="hour" style={{ height: `${Math.max(8, (value / peak) * 72)}px` }} />
          ))}
        </div>
      </section>
      <section className="block">
        <Editable path="scoreDetail.streakLabel" as="p" className="label" />
        <p className="stat">
          {content.live.streak} <Editable path="scoreDetail.streakUnit" as="span" />
        </p>
      </section>
      <section className="block">
        <Editable path="scoreDetail.rankLabel" as="p" className="label" />
        {rank ? (
          <Editable path="live.rankSlip" as="p" className="lede" multiline />
        ) : (
          <Copy
            path="live.rankLine"
            vars={{ rank: content.live.globalRank, city: content.meta.city }}
            as="p"
            className="lede"
            multiline
          />
        )}
      </section>
      <section className="block">
        <Editable path="scoreDetail.bestLabel" as="p" className="label" />
        <Editable path="live.bestMoment" as="p" className="lede" multiline />
      </section>
      <section className="block">
        <Editable path="scoreDetail.fidelityLabel" as="p" className="label" />
        <p className="stat">{content.live.modelFidelity.toFixed(1)}</p>
      </section>
    </Screen>
  )
}
