import { useContent } from '../content/ContentContext.tsx'
import { formatCopy } from '../content/format.ts'
import { Copy } from '../edit/Copy.tsx'
import { Editable } from '../edit/Editable.tsx'
import { useNav } from '../nav/NavContext.tsx'
import { Back, Screen } from '../components/Screen.tsx'

export function WeeklyReport() {
  const { content } = useContent()
  const { setScreen } = useNav()
  const vars = {
    score: content.weekly.weekScore,
    rank: content.weekly.weekRank,
    city: content.meta.city,
  }

  const save = async () => {
    const canvas = document.createElement('canvas')
    canvas.width = 1080
    canvas.height = 1920
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    ctx.fillStyle = '#eceeef'
    ctx.fillRect(0, 0, 1080, 1920)
    const metal = ctx.createLinearGradient(0, 0, 1080, 1920)
    metal.addColorStop(0, '#fcfcfd')
    metal.addColorStop(0.45, '#d5d8dd')
    metal.addColorStop(1, '#b7bcc3')
    ctx.fillStyle = metal
    roundRect(ctx, 120, 280, 840, 1100, 72)
    ctx.fill()
    ctx.fillStyle = '#1a1c1f'
    ctx.textAlign = 'center'
    ctx.font = '500 54px Inter Tight, Helvetica, sans-serif'
    ctx.fillText(content.meta.appName, 540, 460)
    ctx.font = '200 168px Inter Tight, Helvetica, sans-serif'
    const line = formatCopy(content.weekly.line, vars)
    wrap(ctx, line, 540, 760, 760, 180)
    ctx.font = '400 42px Inter Tight, Helvetica, sans-serif'
    wrap(ctx, formatCopy(content.weekly.rank, vars), 540, 1120, 760, 56)
    ctx.font = '500 28px Inter Tight, Helvetica, sans-serif'
    ctx.fillStyle = '#7a828c'
    ctx.fillText(content.weekly.mark, 540, 1560)
    ctx.fillText(content.weekly.tag, 540, 1620)
    const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, 'image/png'))
    if (!blob) return
    const file = new File([blob], 'presence-week.png', { type: 'image/png' })
    if (navigator.canShare?.({ files: [file] })) {
      try {
        await navigator.share({ files: [file] })
        return
      } catch {
        // A cancelled share still leaves the download path.
      }
    }
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'presence-week.png'
    link.click()
    URL.revokeObjectURL(url)
  }

  return (
    <Screen className="screen-center">
      <Back onClick={() => setScreen('you')} />
      <article className="story">
        <p className="story-mark">{content.meta.appName}</p>
        <Copy path="weekly.line" vars={vars} as="p" className="story-score" />
        <Copy path="weekly.rank" vars={vars} as="p" className="story-rank" />
        <Editable path="weekly.mark" as="p" className="story-by" />
        <Editable path="weekly.tag" as="p" className="story-tag" />
      </article>
      <button type="button" className="metal action" onClick={() => void save()}>
        <Editable path="weekly.save" as="span" />
      </button>
    </Screen>
  )
}

function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath()
  ctx.moveTo(x + r, y)
  ctx.arcTo(x + w, y, x + w, y + h, r)
  ctx.arcTo(x + w, y + h, x, y + h, r)
  ctx.arcTo(x, y + h, x, y, r)
  ctx.arcTo(x, y, x + w, y, r)
  ctx.closePath()
}

function wrap(ctx: CanvasRenderingContext2D, text: string, x: number, y: number, max: number, lineHeight: number) {
  const words = text.split(' ')
  let line = ''
  let cursor = y
  for (const word of words) {
    const next = line ? `${line} ${word}` : word
    if (ctx.measureText(next).width > max && line) {
      ctx.fillText(line, x, cursor)
      line = word
      cursor += lineHeight
    } else {
      line = next
    }
  }
  ctx.fillText(line, x, cursor)
}
