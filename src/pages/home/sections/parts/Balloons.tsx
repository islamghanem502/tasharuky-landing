import Balloon, { type BalloonLook } from '@/components/shared/Balloon'

// x, y and width in % of the box under the picture, then the tilt
type Item = BalloonLook & { x: number; y: number; width: number; tilt: number }

const balloons: Item[] = [
  { shape: 'round', color: 'red', x: 8, y: 27, width: 16, tilt: 8 },
  { shape: 'moon', color: 'yellow', x: 31, y: 38, width: 13.5, tilt: -8 },
  { shape: 'round', color: 'white', x: 72, y: 50, width: 13, tilt: 6 },
]

// Eid balloons at the bottom of the hero. They float slowly.
export default function Balloons() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div className="absolute end-0 -bottom-[12vw] aspect-[100/46] w-full side:bottom-0 side:aspect-[100/28] side:w-1/2">
        {balloons.map(({ shape, color, x, y, width, tilt }, i) => (
          // the box moves, not the drawing: lighter to draw. x counts from the left in both languages.
          <div
            key={x}
            className="absolute motion-safe:animate-float"
            style={{ left: `${x}%`, top: `${y}%`, width: `${width}%`, animationDelay: `${i * -2.3}s` }}
          >
            <Balloon shape={shape} color={color} className="w-full" style={{ rotate: `${tilt}deg` }} />
          </div>
        ))}
      </div>
    </div>
  )
}
