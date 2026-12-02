import { useEffect, useRef, type MouseEvent, type PointerEvent } from 'react'

const moveLimit = 12

export function useLongPress(onLongPress: () => void, ms: number) {
  const timer = useRef<number | null>(null)
  const start = useRef<{ x: number; y: number } | null>(null)
  const suppress = useRef(false)
  const fire = useRef(onLongPress)
  const delay = useRef(ms)

  const clear = () => {
    if (timer.current != null) window.clearTimeout(timer.current)
    timer.current = null
  }

  useEffect(() => {
    fire.current = onLongPress
    delay.current = ms
  }, [onLongPress, ms])

  useEffect(() => clear, [])

  const onPointerDown = (event: PointerEvent<HTMLElement>) => {
    suppress.current = false
    start.current = { x: event.clientX, y: event.clientY }
    try {
      event.currentTarget.setPointerCapture(event.pointerId)
    } catch {
      // Capture needs a real pointer. The timer still runs without it.
    }
    clear()
    timer.current = window.setTimeout(() => {
      suppress.current = true
      fire.current()
    }, Math.max(300, delay.current))
  }

  const onPointerMove = (event: PointerEvent<HTMLElement>) => {
    if (!start.current) return
    const dx = event.clientX - start.current.x
    const dy = event.clientY - start.current.y
    if (dx * dx + dy * dy > moveLimit * moveLimit) clear()
  }

  const end = () => {
    clear()
    start.current = null
  }

  const onClickCapture = (event: MouseEvent<HTMLElement>) => {
    if (!suppress.current) return
    event.preventDefault()
    event.stopPropagation()
    suppress.current = false
  }

  const onContextMenu = (event: MouseEvent<HTMLElement>) => {
    event.preventDefault()
  }

  return {
    onPointerDown,
    onPointerMove,
    onPointerUp: end,
    onPointerCancel: end,
    onClickCapture,
    onContextMenu,
  }
}
