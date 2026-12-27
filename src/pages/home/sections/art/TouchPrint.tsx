import { useEffect, useRef, useState } from 'react'
import type { HeroPhoto } from '@/types/content'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { createPainter, fitCanvas } from '@/lib/webgl'
import { touch } from './touch.glsl'

type Props = { photos: HeroPhoto[] }

// One round per photo, in seconds: a light touch, pressing until the photo is whole, then lifting, and a new touch
const time = { light: 0.8, press: 1.4, whole: 3.6, lift: 1.2, touch: 1.7 }
const round = Object.values(time).reduce((a, b) => a + b)
const lift = time.light + time.press + time.whole // when the print starts to lift
const landing = 1.4 // s, the very first touch: both faces are whole 3.6 s after the page opens

// Middle of each photo's crop, so that both faces stay inside the print once it is whole
const focus: Record<HeroPhoto['id'], [x: number, y: number]> = { dignity: [0.51, 0.5], mercy: [0.56, 0.5], growth: [0.54, 0.5] }

const uniforms = ['uSize', 'uMirror', 'uIn', 'uPress', 'uSwap', 'uBeat', 'uFocusA', 'uFocusB', 'uPrint', 'uA', 'uB'] as const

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

// A whole fingerprint that is pressed on the page: it spreads from the point of touch, and the harder it presses the
// wider its ridges grow, until they meet and the photo is whole. Runs by itself. Without WebGL the photo stands alone, and a
// device too slow to keep it moving gets the print as a still picture.
export default function TouchPrint({ photos }: Props) {
  const ref = useRef<HTMLCanvasElement>(null)
  const [plain, setPlain] = useState(false)
  const [life, setLife] = useState(0) // counts up when the browser gives the canvas back
  const reduced = useReducedMotion()

  useEffect(() => {
    const canvas = ref.current!
    const painter = createPainter(canvas, touch, uniforms)
    if (!painter) return setPlain(true)
    const { gl, at: u, paint, dispose } = painter
    gl.uniform1i(u.uPrint, 0)
    gl.uniform1i(u.uA, 1)
    gl.uniform1i(u.uB, 2)
    gl.uniform1f(u.uMirror, document.dir === 'ltr' ? -1 : 1)

    let textures: WebGLTexture[] = []
    let frame = 0
    let start = 0
    let visible = true
    let gone = false
    let taken = false
    let still = reduced
    let last = 0 // when the frame before was drawn
    let pace = 16 // ms between two frames, on average

    // phones may take the canvas away while the page is in the background: allow its return, and start again then
    const lost = (e: Event) => {
      e.preventDefault()
      taken = true
      cancelAnimationFrame(frame)
      visible = false
      watch.disconnect()
    }
    const back = () => setLife((n) => n + 1)
    canvas.addEventListener('webglcontextlost', lost)
    canvas.addEventListener('webglcontextrestored', back)

    const show = (unit: number, texture: WebGLTexture) => {
      gl.activeTexture(gl.TEXTURE0 + unit)
      gl.bindTexture(gl.TEXTURE_2D, texture)
    }

    // Under 20 frames a second for a second or two: no graphics card, or a very old phone. One long wait (another tab) does not count
    const keepsUp = (now: number) => {
      if (last) pace += (Math.min(now - last, 250) - pace) * 0.06
      last = now
      return pace < 50
    }

    const draw = (now: number) => {
      still ||= !keepsUp(now)
      const t = still ? landing : Math.max(now - start, 0) / 1000
      const played = Math.max(t - landing, 0)
      const n = Math.floor(played / round) % photos.length
      const next = (n + 1) % photos.length
      const s = played % round
      show(1, textures[n + 1])
      show(2, textures[next + 1])
      gl.uniform2f(u.uFocusA, ...focus[photos[n].id])
      gl.uniform2f(u.uFocusB, ...focus[photos[next].id])
      gl.uniform1f(u.uIn, Math.min(t / landing, 1))
      gl.uniform1f(u.uPress, s < lift ? ease((s - time.light) / time.press) : 1 - ease((s - lift) / time.lift))
      gl.uniform1f(u.uSwap, Math.max((s - lift - time.lift) / time.touch, 0))
      gl.uniform1f(u.uBeat, still ? 0 : beat(t))
      paint()
      if (!still && visible) frame = requestAnimationFrame(draw)
    }

    const size = new ResizeObserver(() => {
      fitCanvas(canvas, gl)
      gl.uniform2f(u.uSize, canvas.width, canvas.height)
      if (still) draw(0)
    })
    // stop drawing once the hero is out of sight
    const watch = new IntersectionObserver(([entry]) => {
      const was = visible
      visible = entry.isIntersecting
      last = 0
      if (visible && !was && !still) frame = requestAnimationFrame(draw)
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
      canvas.removeEventListener('webglcontextlost', lost)
      canvas.removeEventListener('webglcontextrestored', back)
      cancelAnimationFrame(frame)
      size.disconnect()
      watch.disconnect()
      if (taken) return // everything on it went with it
      textures.forEach((texture) => gl.deleteTexture(texture))
      dispose()
    }
  }, [photos, reduced, life])

  return (
    <figure className="relative mx-auto mt-2 aspect-[1/1.2] w-[min(96%,48svh)] side:absolute side:bottom-[-2%] side:left-[4.5vw] side:mt-0 side:w-[min(44vw,78svh,750px)] ltr:side:right-[4.5vw] ltr:side:left-auto">
      {plain ? (
        <img src={photos[0].src} alt="" className="absolute inset-[7%] h-[86%] w-[86%] rounded-[48%] object-cover" />
      ) : (
        <canvas ref={ref} aria-hidden="true" className="absolute inset-0 size-full" />
      )}
      <figcaption className="sr-only">{photos.map((p) => p.alt).join('. ')}</figcaption>
    </figure>
  )
}
