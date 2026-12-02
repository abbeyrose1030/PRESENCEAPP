import { useRef, useState } from 'react'
import { Editable } from '../edit/Editable.tsx'
import { useContent } from '../content/ContentContext.tsx'
import { useEditMode } from '../edit/EditModeContext.tsx'
import { useNav } from '../nav/NavContext.tsx'
import { Action, Screen } from '../components/Screen.tsx'
import { Wordmark } from '../shell/Wordmark.tsx'

export function Promise() {
  const { content } = useContent()
  const { editing } = useEditMode()
  const { setScreen } = useNav()
  const [index, setIndex] = useState(0)
  const startX = useRef(0)
  const cards = content.promise.cards
  const last = index >= cards.length - 1

  const go = (next: number) => {
    if (editing) return
    setIndex(Math.max(0, Math.min(cards.length - 1, next)))
  }

  return (
    <Screen className="screen-center">
      <Wordmark size="quiet" />
      <div
        className="promise"
        onPointerDown={(event) => {
          startX.current = event.clientX
        }}
        onPointerUp={(event) => {
          const delta = event.clientX - startX.current
          if (delta < -40) go(index + 1)
          if (delta > 40) go(index - 1)
        }}
      >
        {cards[index] ? (
          <div className="promise-card" key={index}>
            <Editable path={`promise.cards.${index}.title`} as="h1" className="display" />
            <Editable path={`promise.cards.${index}.body`} as="p" className="lede" multiline />
          </div>
        ) : null}
        <div className="dots">
          {cards.map((card, dot) => (
            <button
              key={card.title}
              type="button"
              className={dot === index ? 'dot is-current' : 'dot'}
              onClick={() => go(dot)}
              aria-label={card.title}
            />
          ))}
        </div>
      </div>
      {last ? <Action path="promise.begin" onClick={() => setScreen('permissions')} /> : null}
    </Screen>
  )
}
