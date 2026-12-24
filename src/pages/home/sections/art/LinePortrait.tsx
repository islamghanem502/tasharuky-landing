import { useEffect, useRef, useState } from 'react'
import type { HeroPhoto } from '@/types/content'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { createPainter, fitCanvas } from '@/lib/webgl'
import { fragment } from './lines.glsl'
import { stage } from './stage'
import Wall from './Wall'

type Props = { photos: HeroPhoto[] }

// Darkest and lightest tone of the people in each photo, so every portrait uses the full range of line widths
const tones: Record<HeroPhoto['id'], [number, number]> = { dignity: [0.08, 0.84], mercy: [0.08, 0.8], growth: [0.08, 0.7] }

// One round per photo, in seconds: drawn in lines, opens into the photo, stays, back to lines, gives way to the next
const time = { drawn: 3, open: 2.2, whole: 2.6, close: 1.4, swap: 1.8 }
const round = Object.values(time).reduce((a, b) => a + b)
const pitch = 9.5 // css px between ridges on a 760 px portrait

const uniforms = ['uScale', 'uSide', 'uPitch', 'uTime', 'uIn', 'uSwap', 'uOpen', 'uRangeA', 'uRangeB', 'uSun', 'uA', 'uB'] as const

const clamp = (x: number) => Math.min(Math.max(x, 0), 1)
const ease = (x: number) => clamp(x) ** 2 * (3 - 2 * clamp(x))

const load = (src: string) =>
  new Promise<HTMLImageElement>((resolve, reject) => {
    const img = new Image()
    img.onload = () => resolve(img)
    img.onerror = reject
    img.src = src
  })

// People drawn with the flowing ridges of a fingerprint that also run through the wall behind them, each opening into the real photo.
// Drawn on a canvas; without WebGL the first photo stands in, and with reduced motion it is a still drawing.
export default function LinePortrait({ photos }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const boxRef = useRef<HTMLElement>(null)
  const [plain, setPlain] = useState(false)
  const reduced = useReducedMotion()

  useEffect(() => {
    const canvas = canvasRef.current!
    const painter = createPainter(canvas, fragment, uniforms)
    if (!painter) return setPlain(true)
    const { gl, at: u, paint, dispose } = painter
    gl.uniform1i(u.uA, 0)
    gl.uniform1i(u.uB, 1)
    gl.uniform1f(u.uSun, document.dir === 'ltr' ? -1 : 1)

    const textures: WebGLTexture[] = []
    let frame = 0
    let start = 0
    let visible = true
    let gone = false

    const fit = () => {
      const { box, scale } = fitCanvas(canvas, gl)
      gl.uniform1f(u.uScale, scale)
      gl.uniform1f(u.uSide, box.width)
      gl.uniform1f(u.uPitch, Math.max((pitch * box.width) / 760, 6))
    }

    const draw = (now: number) => {
      const t = reduced ? 1.6 : Math.max(now - start, 0) / 1000
      const n = Math.floor(t / round) % textures.length
      const next = (n + 1) % textures.length
      const s = t % round
      const opened = time.drawn + time.open
      const closing = opened + time.whole
      const swapping = closing + time.close
      const range = (i: number) => tones[photos[i].id]
      gl.activeTexture(gl.TEXTURE0)
      gl.bindTexture(gl.TEXTURE_2D, textures[n])
      gl.activeTexture(gl.TEXTURE1)
      gl.bindTexture(gl.TEXTURE_2D, textures[next])
      gl.uniform2f(u.uRangeA, ...range(n))
      gl.uniform2f(u.uRangeB, ...range(next))
      gl.uniform1f(u.uTime, t)
      gl.uniform1f(u.uIn, reduced ? 1 : ease(t / 2.4))
      gl.uniform1f(u.uOpen, s < closing ? ease((s - time.drawn) / time.open) : 1 - ease((s - closing) / time.close))
      gl.uniform1f(u.uSwap, ease((s - swapping) / time.swap))
      paint()
      if (!reduced && visible) frame = requestAnimationFrame(draw)
    }

    const size = new ResizeObserver(() => {
      fit()
      if (textures.length && reduced) draw(0)
    })
    // stop drawing once the hero is out of sight
    const watch = new IntersectionObserver(([entry]) => {
      const was = visible
      visible = entry.isIntersecting
      if (visible && !was && textures.length && !reduced) frame = requestAnimationFrame(draw)
    })

    Promise.all(photos.map((p) => load(p.cut)))
      .then((images) => {
        if (gone) return
        for (const img of images) {
          const texture = gl.createTexture()
          gl.bindTexture(gl.TEXTURE_2D, texture)
          gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img)
          gl.generateMipmap(gl.TEXTURE_2D)
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR)
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
          textures.push(texture)
        }
        fit()
        start = performance.now()
        size.observe(canvas)
        watch.observe(canvas)
        frame = requestAnimationFrame(draw)
      })
      .catch(() => setPlain(true))

    return () => {
      gone = true
      cancelAnimationFrame(frame)
      size.disconnect()
      watch.disconnect()
      textures.forEach((x) => gl.deleteTexture(x))
      dispose()
    }
  }, [photos, reduced])

  return (
    <>
      <Wall around={boxRef} className="-z-20" />
      <figure ref={boxRef} className={stage}>
        <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 size-full" />
        {plain && <img src={photos[0].cut} alt="" className="relative size-full object-cover" />}
        <figcaption className="sr-only">{photos.map((p) => p.alt).join('. ')}</figcaption>
      </figure>
    </>
  )
}
