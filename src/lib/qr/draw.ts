import QRCode from 'qrcode'

// The code is drawn in 220-unit coordinates. The PNG uses a 5x canvas (1100 px) and the SVG
// uses the same drawing calls through SvgPen, so both downloads always look the same.
export const CANVAS_SIZE = 220
export const CANVAS_SCALE = 5
const QUIET_ZONE = 4 // modules of empty margin on every side, as the QR standard asks
const FRAME_INSET = 5 // space taken by the frame line
const LABEL_H = 28 // height of the "SCAN ME" band

type QRPen = Pick<CanvasRenderingContext2D, 'fillStyle' | 'strokeStyle' | 'lineWidth' | 'font' | 'textAlign' | 'textBaseline' | 'beginPath' | 'moveTo' | 'lineTo' | 'closePath' | 'arc' | 'roundRect' | 'fill' | 'stroke' | 'fillRect' | 'strokeRect' | 'fillText'> & {
  drawImage(image: HTMLImageElement, x: number, y: number, w: number, h: number): void
}

export interface QRDesign {
  color: string
  background: string
  frame: string
  body: string
  edge: string
  logo: HTMLImageElement | null
}

function arcRect(ctx: QRPen, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath()
  ctx.roundRect(x, y, w, h, r)
  ctx.fill()
}

function drawModuleShape(ctx: QRPen, x: number, y: number, size: number, shape: string, color: string) {
  ctx.fillStyle = color
  const r = size / 2
  const cx = x + r
  const cy = y + r
  const pad = size * 0.06
  switch (shape) {
    case 'Dots':
      ctx.beginPath()
      ctx.arc(cx, cy, r * 0.8, 0, Math.PI * 2)
      ctx.fill()
      break
    case 'Rounded':
      arcRect(ctx, x + pad, y + pad, size - pad * 2, size - pad * 2, size * 0.3)
      break
    case 'Extra Round':
      arcRect(ctx, x + pad, y + pad, size - pad * 2, size - pad * 2, size * 0.48)
      break
    default:
      // Slight overlap hides the hairlines that antialiasing leaves between square modules.
      ctx.fillRect(x, y, size + 0.05, size + 0.05)
  }
}

function drawFinderPattern(ctx: QRPen, x: number, y: number, cellSize: number, edgeStyle: string, color: string, bg: string) {
  const outer = cellSize * 7
  const inner = cellSize * 3
  const mid = (outer - inner) / 2

  function squareRing() {
    ctx.fillStyle = color
    ctx.fillRect(x, y, outer, outer)
    ctx.fillStyle = bg
    ctx.fillRect(x + cellSize, y + cellSize, outer - cellSize * 2, outer - cellSize * 2)
    ctx.fillStyle = color
    ctx.fillRect(x + mid, y + mid, inner, inner)
  }

  function roundOutRing() {
    const ro = outer / 2
    ctx.fillStyle = color
    arcRect(ctx, x, y, outer, outer, ro * 0.45)
    ctx.fillStyle = bg
    arcRect(ctx, x + cellSize, y + cellSize, outer - cellSize * 2, outer - cellSize * 2, ro * 0.28)
    ctx.fillStyle = color
    ctx.fillRect(x + mid, y + mid, inner, inner)
  }

  function roundInRing() {
    ctx.fillStyle = color
    ctx.fillRect(x, y, outer, outer)
    ctx.fillStyle = bg
    ctx.fillRect(x + cellSize, y + cellSize, outer - cellSize * 2, outer - cellSize * 2)
    ctx.fillStyle = color
    const ri = inner / 2
    arcRect(ctx, x + mid, y + mid, inner, inner, ri * 0.5)
  }

  function roundBothRing() {
    const ro = outer / 2
    const ri = inner / 2
    ctx.fillStyle = color
    arcRect(ctx, x, y, outer, outer, ro * 0.45)
    ctx.fillStyle = bg
    arcRect(ctx, x + cellSize, y + cellSize, outer - cellSize * 2, outer - cellSize * 2, ro * 0.28)
    ctx.fillStyle = color
    arcRect(ctx, x + mid, y + mid, inner, inner, ri * 0.5)
  }

  function circleRing() {
    const cx = x + outer / 2
    const cy = y + outer / 2
    ctx.fillStyle = color
    ctx.beginPath()
    ctx.arc(cx, cy, outer / 2, 0, Math.PI * 2)
    ctx.fill()
    ctx.fillStyle = bg
    ctx.beginPath()
    ctx.arc(cx, cy, outer / 2 - cellSize, 0, Math.PI * 2)
    ctx.fill()
    ctx.fillStyle = color
    ctx.beginPath()
    ctx.arc(cx, cy, inner / 2, 0, Math.PI * 2)
    ctx.fill()
  }

  // The outer ring stays square: a fully diamond-shaped marker was not found by every scanner.
  function diamondRing() {
    squareRing()
    ctx.fillStyle = bg
    ctx.fillRect(x + mid, y + mid, inner, inner)
    ctx.fillStyle = color
    ctx.beginPath()
    ctx.moveTo(x + outer / 2, y + mid - cellSize * 0.3)
    ctx.lineTo(x + mid + inner + cellSize * 0.3, y + outer / 2)
    ctx.lineTo(x + outer / 2, y + mid + inner + cellSize * 0.3)
    ctx.lineTo(x + mid - cellSize * 0.3, y + outer / 2)
    ctx.closePath()
    ctx.fill()
  }

  switch (edgeStyle) {
    case 'Round Out': roundOutRing(); break
    case 'Round In': roundInRing(); break
    case 'Round Both': roundBothRing(); break
    case 'Circle': circleRing(); break
    case 'Diamond': diamondRing(); break
    default: squareRing()
  }
}

function drawFrame(ctx: QRPen, frame: string, size: number, qrColor: string, labelColor: string) {
  if (frame === 'No Frame') return
  if (frame === 'Simple Border') {
    ctx.strokeStyle = qrColor
    ctx.lineWidth = 3
    ctx.strokeRect(3, 3, size - 6, size - 6)
  }
  if (frame === 'Rounded') {
    ctx.strokeStyle = qrColor
    ctx.lineWidth = 3
    ctx.beginPath()
    ctx.roundRect(3, 3, size - 6, size - 6, 16)
    ctx.stroke()
  }
  if (frame === 'Scan Me') {
    ctx.strokeStyle = qrColor
    ctx.lineWidth = 3
    ctx.beginPath()
    ctx.roundRect(3, 3, size - 6, size - 6, 12)
    ctx.stroke()
    const labelH = LABEL_H
    ctx.fillStyle = qrColor
    ctx.beginPath()
    ctx.roundRect(3, size - labelH - 3, size - 6, labelH, [0, 0, 12, 12])
    ctx.fill()
    ctx.fillStyle = labelColor
    ctx.font = 'bold 13px Inter, system-ui, sans-serif'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillText('SCAN ME', size / 2, size - labelH / 2 - 3)
  }
}

export function drawQRDesign(ctx: QRPen, content: string, d: QRDesign) {
  const modules = QRCode.create(content, { errorCorrectionLevel: 'M' }).modules
  const count = modules.size
  const inset = d.frame === 'No Frame' ? 0 : FRAME_INSET
  const label = d.frame === 'Scan Me' ? LABEL_H : 0
  const cell = (CANVAS_SIZE - inset * 2 - label) / (count + QUIET_ZONE * 2)
  const width = count * cell
  const left = (CANVAS_SIZE - width) / 2
  const top = (CANVAS_SIZE - label - width) / 2

  ctx.fillStyle = d.background
  ctx.fillRect(0, 0, CANVAS_SIZE, CANVAS_SIZE)

  const finders = [[0, 0], [0, count - 7], [count - 7, 0]]
  for (let row = 0; row < count; row++) {
    for (let col = 0; col < count; col++) {
      if (finders.some(([r, c]) => row >= r && row < r + 7 && col >= c && col < c + 7)) continue
      if (modules.get(row, col)) drawModuleShape(ctx, left + col * cell, top + row * cell, cell, d.body, d.color)
    }
  }
  finders.forEach(([r, c]) => drawFinderPattern(ctx, left + c * cell, top + r * cell, cell, d.edge, d.color, d.background))
  drawFrame(ctx, d.frame, CANVAS_SIZE, d.color, d.background)

  if (d.logo) {
    const box = width * 0.22
    const pad = width * 0.012
    const ratio = (d.logo.naturalWidth || 1) / (d.logo.naturalHeight || 1)
    const w = ratio >= 1 ? box : box * ratio
    const h = ratio >= 1 ? box / ratio : box
    const cx = left + width / 2
    const cy = top + width / 2
    ctx.fillStyle = d.background
    ctx.fillRect(cx - w / 2 - pad, cy - h / 2 - pad, w + pad * 2, h + pad * 2)
    ctx.drawImage(d.logo, cx - w / 2, cy - h / 2, w, h)
  }
}

const esc = (v: string) => v.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
const n = (v: number) => +v.toFixed(3)

// The few canvas calls used above, written out as SVG elements.
class SvgPen implements QRPen {
  fillStyle: QRPen['fillStyle'] = '#000'
  strokeStyle: QRPen['strokeStyle'] = '#000'
  lineWidth = 1
  font = ''
  textAlign: CanvasTextAlign = 'start'
  textBaseline: CanvasTextBaseline = 'alphabetic'
  private path = ''
  private out: string[] = []

  beginPath() { this.path = '' }
  moveTo(x: number, y: number) { this.path += `M${n(x)} ${n(y)}` }
  lineTo(x: number, y: number) { this.path += `L${n(x)} ${n(y)}` }
  closePath() { this.path += 'Z' }
  // Only full circles are drawn.
  arc(x: number, y: number, r: number) { this.path += `M${n(x - r)} ${n(y)}a${n(r)} ${n(r)} 0 1 0 ${n(r * 2)} 0a${n(r)} ${n(r)} 0 1 0 ${n(-r * 2)} 0Z` }
  roundRect(x: number, y: number, w: number, h: number, radii: number | DOMPointInit | Iterable<number | DOMPointInit> = 0) {
    const [tl, tr, br, bl] = (typeof radii === 'number' ? [radii, radii, radii, radii] : [...(radii as number[])]).map(r => Math.min(r, w / 2, h / 2))
    this.path += `M${n(x + tl)} ${n(y)}H${n(x + w - tr)}A${n(tr)} ${n(tr)} 0 0 1 ${n(x + w)} ${n(y + tr)}V${n(y + h - br)}A${n(br)} ${n(br)} 0 0 1 ${n(x + w - br)} ${n(y + h)}H${n(x + bl)}A${n(bl)} ${n(bl)} 0 0 1 ${n(x)} ${n(y + h - bl)}V${n(y + tl)}A${n(tl)} ${n(tl)} 0 0 1 ${n(x + tl)} ${n(y)}Z`
  }
  fill() { this.out.push(`<path d="${this.path}" fill="${this.fillStyle}"/>`) }
  stroke() { this.out.push(`<path d="${this.path}" fill="none" stroke="${this.strokeStyle}" stroke-width="${this.lineWidth}"/>`) }
  fillRect(x: number, y: number, w: number, h: number) { this.out.push(`<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" fill="${this.fillStyle}"/>`) }
  strokeRect(x: number, y: number, w: number, h: number) { this.out.push(`<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" fill="none" stroke="${this.strokeStyle}" stroke-width="${this.lineWidth}"/>`) }
  fillText(text: string, x: number, y: number) { this.out.push(`<text x="${n(x)}" y="${n(y)}" fill="${this.fillStyle}" font-family="Inter, Arial, sans-serif" font-weight="700" font-size="13" text-anchor="middle" dominant-baseline="central">${esc(text)}</text>`) }
  drawImage(image: HTMLImageElement, x: number, y: number, w: number, h: number) { this.out.push(`<image x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" href="${esc(image.src)}"/>`) }
  toString() { return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${CANVAS_SIZE} ${CANVAS_SIZE}" width="1100" height="1100">${this.out.join('')}</svg>` }
}

export function qrDesignSVG(content: string, design: QRDesign) {
  const pen = new SvgPen()
  drawQRDesign(pen, content, design)
  return pen.toString()
}

// WiFi and vCard text use these characters as separators, so they must be escaped inside a value.
export const escapeWifi = (v: string) => v.replace(/([\\;,:"])/g, '\\$1')
export const escapeVCard = (v: string) => v.replace(/([\\;,])/g, '\\$1').replace(/\r?\n/g, '\\n')

function luminance(hex: string) {
  const [r, g, b] = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255).map(c => c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4)
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

// True when many cameras would struggle: too little contrast, or a light code on a dark background.
export function hardToScan(color: string, background: string) {
  const code = luminance(color), back = luminance(background)
  return code >= back || (back + 0.05) / (code + 0.05) < 3
}
