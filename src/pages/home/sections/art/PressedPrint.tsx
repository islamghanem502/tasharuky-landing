import { useEffect, useRef, useState } from 'react'
import type { HeroPhoto } from '@/types/content'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { createPainter, fitCanvas } from '@/lib/webgl'
import { pressed } from './pressed.glsl'

// Seconds of one round per photo: a light touch, pressing until the photo is whole, then lifting, and a new touch
type Round = { light: number; press: number; whole: number; lift: number; touch: number }

export type Look = {
  round: Round
  landing: number // s, the very first touch
  spread: [first: number, again: number] // s, how long a touch takes to reach the rim
  finger?: number // s until the finger hits the page; its shadow comes and goes with every touch
  lean: number // radians
  shift?: number // moves the photo sideways inside the print, for a print that the page cuts
  // Middle of the print from the canvas's top left, and half its width, for an Arabic page (mirrored in English)
  place: (width: number, height: number) => [x: number, y: number, half: number]
}

type Props = { photos: HeroPhoto[]; look: Look; className: string; plainClassName: string }

// Middle of each photo's crop, so that both faces stay inside the print once it is whole
const focus: Record<HeroPhoto['id'], [x: number, y: number]> = { dignity: [0.51, 0.5], mercy: [0.56, 0.5], growth: [0.54, 0.5] }

const uniforms = ['uSize', 'uPlace', 'uLean', 'uIn', 'uPress', 'uSwap', 'uBeat', 'uHit', 'uFinger', 'uFocusA', 'uFocusB', 'uPrint', 'uA', 'uB'] as const

const ease = (x: number) => {
  const t = Math.min(Math.max(x, 0), 1)
  return t * t * (3 - 2 * t)
}
// two soft beats, like a pulse under the skin
const beat = (t: number) => Math.exp(-(((t % 1.4) - 0.2) ** 2) / 0.008) + 0.6 * Math.exp(-(((t % 1.4) - 0.48) ** 2) / 0.01)

const load = (src: string) =>
  new Promise<HTMLImageElement>((resolve, reject) => {
    const img = new Image()
    img.onload = () => resolve(img)
    img.onerror = reject
    img.src = src
  })

// the shadow of a finger that comes, touches at `hit` and leaves
const finger = (t: number, hit: number) => ease(t / hit) * (1 - ease((t - hit - 0.4) / 0.9))

// A whole fingerprint that is pressed on the page: it spreads from the point of touch, and the harder it presses the
// wider its ridges grow, until they meet and the photo is whole. Runs by itself. Without WebGL the photo stands alone.
export default function PressedPrint({ photos, look, className, plainClassName }: Props) {
  const ref = useRef<HTMLCanvasElement>(null)
  const [plain, setPlain] = useState(false)
  const reduced = useReducedMotion()

  useEffect(() => {
    const canvas = ref.current!
    const painter = createPainter(canvas, pressed, uniforms)
    if (!painter) return setPlain(true)
    const { gl, at: u, paint, dispose } = painter
    gl.uniform1i(u.uPrint, 0)
    gl.uniform1i(u.uA, 1)
    gl.uniform1i(u.uB, 2)
    const side = document.dir === 'ltr' ? -1 : 1
    const { round, landing, spread, finger: hit = 0 } = look
    const total = Object.values(round).reduce((a, b) => a + b)
    const lift = round.light + round.press + round.whole
    const crop = ({ id }: HeroPhoto) => [focus[id][0] + side * (look.shift ?? 0), focus[id][1]] as const
    gl.uniform1f(u.uLean, side * look.lean)

    let textures: WebGLTexture[] = []
    let frame = 0
    let start = 0
    let visible = true
    let gone = false

    const show = (unit: number, texture: WebGLTexture) => {
      gl.activeTexture(gl.TEXTURE0 + unit)
      gl.bindTexture(gl.TEXTURE_2D, texture)
    }

    const draw = (now: number) => {
      const t = reduced ? landing : Math.max(now - start, 0) / 1000
      const played = Math.max(t - landing, 0)
      const n = Math.floor(played / total) % photos.length
      const next = (n + 1) % photos.length
      const s = played % total
      const since = t < landing ? t : s - lift - round.lift // s since the latest touch began
      show(1, textures[n + 1])
      show(2, textures[next + 1])
      gl.uniform2f(u.uFocusA, ...crop(photos[n]))
      gl.uniform2f(u.uFocusB, ...crop(photos[next]))
      gl.uniform1f(u.uIn, reduced ? 1 : Math.min(Math.max(t - hit, 0) / spread[0], 1))
      gl.uniform1f(u.uPress, s < lift ? ease((s - round.light) / round.press) : 1 - ease((s - lift) / round.lift))
      gl.uniform1f(u.uSwap, t < landing ? 0 : Math.min(Math.max(since - hit, 0) / spread[1], 1))
      gl.uniform1f(u.uBeat, reduced ? 0 : beat(t))
      gl.uniform1f(u.uHit, hit && since > hit && !reduced ? Math.exp((hit - since) / 0.25) : 0)
      gl.uniform1f(u.uFinger, hit && since > 0 && !reduced ? finger(since, hit) : 0)
      paint()
      if (!reduced && visible) frame = requestAnimationFrame(draw)
    }

    const size = new ResizeObserver(() => {
      const { box, scale } = fitCanvas(canvas, gl)
      const [x, y, half] = look.place(box.width, box.height)
      gl.uniform2f(u.uSize, canvas.width, canvas.height)
      gl.uniform3f(u.uPlace, (side > 0 ? x : box.width - x) * scale, y * scale, half * scale)
      if (reduced) draw(0)
    })
    // stop drawing once the hero is out of sight
    const watch = new IntersectionObserver(([entry]) => {
      const was = visible
      visible = entry.isIntersecting
      if (visible && !was && !reduced) frame = requestAnimationFrame(draw)
    })

    Promise.all(['/images/hero/print.webp', ...photos.map((p) => p.src)].map(load))
      .then((images) => {
        if (gone) return
        textures = images.map((img) => {
          const texture = gl.createTexture()
          gl.bindTexture(gl.TEXTURE_2D, texture)
          gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img)
          gl.generateMipmap(gl.TEXTURE_2D)
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR)
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
          return texture
        })
        show(0, textures[0])
        start = performance.now()
        size.observe(canvas)
        watch.observe(canvas)
        frame = requestAnimationFrame(draw)
      })
      .catch(() => !gone && setPlain(true))

    return () => {
      gone = true
      cancelAnimationFrame(frame)
      size.disconnect()
      watch.disconnect()
      textures.forEach((texture) => gl.deleteTexture(texture))
      dispose()
    }
  }, [photos, look, reduced])

  return (
    <figure className={className}>
      {plain ? <img src={photos[0].src} alt="" className={plainClassName} /> : <canvas ref={ref} aria-hidden="true" className="absolute inset-0 size-full" />}
      <figcaption className="sr-only">{photos.map((p) => p.alt).join('. ')}</figcaption>
    </figure>
  )
}
