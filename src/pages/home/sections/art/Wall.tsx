import { useEffect, useRef, type RefObject } from 'react'
import { createPainter, fitCanvas } from '@/lib/webgl'
import { cn } from '@/lib/utils'
import { wall } from './wall.glsl'

type Props = {
  around: RefObject<HTMLElement | null> // the print is pressed around this element
  carve?: number // depth of the print, 0 for a plain wall
  className?: string
}

// The painted wall behind the hero, in raking sunlight. Drawn once, at the screen's own resolution: it stays sharp on
// any display and there is no image to download. Without WebGL the plain brand colour stays.
export default function Wall({ around, carve = 9, className }: Props) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current!
    const painter = createPainter(canvas, wall, ['uSize', 'uScale', 'uBox', 'uCarve', 'uSun'])
    if (!painter) return
    const { gl, at, paint, dispose } = painter
    const size = new ResizeObserver(() => {
      if (!around.current) return // leaving the page
      const { box, scale } = fitCanvas(canvas, gl)
      const b = around.current.getBoundingClientRect()
      gl.uniform2f(at.uSize, box.width, canvas.height / scale)
      gl.uniform1f(at.uScale, scale)
      gl.uniform3f(at.uBox, b.left - box.left, b.top - box.top, b.width)
      gl.uniform1f(at.uCarve, carve)
      gl.uniform1f(at.uSun, document.dir === 'ltr' ? -1 : 1)
      paint()
    })
    size.observe(canvas)
    return () => {
      size.disconnect()
      dispose()
    }
  }, [around, carve])

  return <canvas ref={ref} aria-hidden="true" className={cn('pointer-events-none absolute inset-0 size-full', className)} />
}
