import { readFileSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { parse } from 'opentype.js/dist/opentype.mjs'
import sharp from 'sharp'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const fontFile = resolve(
  root,
  'node_modules/@fontsource/inter-tight/files/inter-tight-latin-500-normal.woff',
)
const bytes = readFileSync(fontFile)
const font = parse(bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength))
const fontSize = 112
const tracking = fontSize * 0.16
let cursor = 0
let minX = Infinity
let minY = Infinity
let maxX = -Infinity
let maxY = -Infinity
const parts = []
for (const character of 'PRESENCE') {
  const glyph = font.charToGlyph(character)
  const glyphPath = glyph.getPath(cursor, 0, fontSize)
  const box = glyphPath.getBoundingBox()
  if (Number.isFinite(box.x1)) {
    minX = Math.min(minX, box.x1)
    minY = Math.min(minY, box.y1)
    maxX = Math.max(maxX, box.x2)
    maxY = Math.max(maxY, box.y2)
  }
  parts.push(glyphPath.toPathData(2))
  cursor += (glyph.advanceWidth * fontSize) / font.unitsPerEm + tracking
}
const d = parts.join(' ')
const tx = (512 - (minX + maxX) / 2).toFixed(2)
const ty = (528 - (minY + maxY) / 2).toFixed(2)
const lineY = (Number(ty) + minY - 46).toFixed(2)

const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="1024" viewBox="0 0 1024 1024">
  <defs>
    <linearGradient id="metal" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#fcfcfd"/>
      <stop offset="24%" stop-color="#e3e6ea"/>
      <stop offset="42%" stop-color="#f8f9fa"/>
      <stop offset="62%" stop-color="#c4c9d0"/>
      <stop offset="78%" stop-color="#f4f5f7"/>
      <stop offset="100%" stop-color="#b4bbc3"/>
    </linearGradient>
    <linearGradient id="sheen" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#ffffff" stop-opacity="0.55"/>
      <stop offset="46%" stop-color="#ffffff" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="spec" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#ffffff" stop-opacity="0"/>
      <stop offset="46%" stop-color="#ffffff" stop-opacity="0"/>
      <stop offset="50%" stop-color="#ffffff" stop-opacity="0.72"/>
      <stop offset="54%" stop-color="#ffffff" stop-opacity="0"/>
      <stop offset="100%" stop-color="#ffffff" stop-opacity="0"/>
    </linearGradient>
    <pattern id="brush" width="4" height="4" patternUnits="userSpaceOnUse">
      <path d="M0 0.5 H4" stroke="#ffffff" stroke-opacity="0.28" stroke-width="0.7"/>
    </pattern>
    <radialGradient id="vignette" cx="50%" cy="38%" r="72%">
      <stop offset="0%" stop-color="#ffffff" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#1a1c1f" stop-opacity="0.16"/>
    </radialGradient>
  </defs>
  <rect width="1024" height="1024" fill="url(#metal)"/>
  <rect width="1024" height="1024" fill="url(#brush)"/>
  <rect width="1024" height="1024" fill="url(#sheen)"/>
  <rect width="1024" height="1024" fill="url(#spec)"/>
  <rect width="1024" height="1024" fill="url(#vignette)"/>
  <rect x="438" y="${lineY}" width="148" height="3" rx="1.5" fill="#ffffff" fill-opacity="0.82"/>
  <rect x="438" y="${Number(lineY) + 1}" width="148" height="2" rx="1" fill="#525a63"/>
  <g transform="translate(${tx} ${ty})">
    <path d="${d}" fill="#ffffff" fill-opacity="0.8" transform="translate(0 1.6)"/>
    <path d="${d}" fill="#4c545d"/>
  </g>
</svg>
`

const svgPath = resolve(root, 'public/icons/mark.svg')
writeFileSync(svgPath, svg)
const input = Buffer.from(svg)

await sharp(input).resize(180, 180).png().toFile(resolve(root, 'public/icons/apple-touch-icon.png'))
await sharp(input).resize(192, 192).png().toFile(resolve(root, 'public/icons/icon-192.png'))
await sharp(input).resize(512, 512).png().toFile(resolve(root, 'public/icons/icon-512.png'))
console.log('Wrote silver PRESENCE icons')
