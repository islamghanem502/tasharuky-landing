import type { HeroPhoto } from '@/types/content'
import { useCycle } from '@/hooks/useCycle'
import { cn } from '@/lib/utils'
import { stage } from './stage'

type Props = { photos: HeroPhoto[] }
type Pill = [left: number, width: number, top: number, height: number] // % of the stage

const phases = [900, 5600] as const // ms: dots, then open

// The pills of each photo, cut so that no face falls in a gap
const open: Record<HeroPhoto['id'], Pill[]> = {
  dignity: [
    [0, 14, 48, 42],
    [16.6, 36, 6, 86],
    [55.2, 28, 20, 80],
    [85.8, 14.2, 42, 40],
  ],
  mercy: [
    [0, 14, 32, 46],
    [16.6, 20.6, 40, 56],
    [39.8, 35, 0, 90],
    [77.4, 22.6, 12, 70],
  ],
  growth: [
    [0, 20, 40, 48],
    [22.6, 32, 4, 84],
    [57.2, 27, 18, 82],
    [86.8, 13.2, 50, 36],
  ],
}
const dots: Pill[] = [
  [2, 13, 70, 13],
  [28, 13, 30, 13],
  [59, 13, 58, 13],
  [84, 13, 18, 13],
]

const clip = ([left, width, top, height]: Pill) => `inset(${top}% ${100 - left - width}% ${100 - top - height}% ${left}% round 999px)`

// The guide's pattern of pills and dots, alive: dots stretch into pills, and the pills open onto one photo.
export default function PillWindows({ photos }: Props) {
  const { active, phase } = useCycle(photos.length, phases, 1)
  const isOpen = phase === 1
  const pills = isOpen ? open[photos[active].id] : dots
  const delay = (i: number) => ({ transitionDelay: `${i * 90}ms` })
  const layer = 'absolute inset-0 size-full transition-[clip-path,opacity] [transition-duration:1200ms,400ms] ease-soft'

  return (
    <figure
      className={cn(stage, 'me-auto mb-10 w-[88%] side:bottom-[7%] side:left-[5%] side:me-0 side:mb-0 side:w-[min(44vw,78svh,740px)] ltr:side:right-[5%]')}
    >
      {/* behind: the same pills in gold outline, a step out of line */}
      {pills.map(([left, width, top, height], i) => (
        <span
          key={i}
          className={cn(
            'absolute rounded-full border-[2.5px] border-gold transition-[left,width,top,height,opacity] duration-1200 ease-soft',
            !isOpen && 'opacity-0',
          )}
          style={{ left: `${left}%`, width: `${width}%`, top: `${isOpen ? top + (i % 2 ? -7 : 7) : top}%`, height: `${height}%`, ...delay(i) }}
        />
      ))}
      {pills.map((pill, i) => (
        <span key={i} className={cn(layer, i % 2 ? 'bg-ivory' : 'bg-gold')} style={{ clipPath: clip(pill), ...delay(i) }} />
      ))}
      {photos.map((photo, p) =>
        pills.map((pill, i) => (
          <img
            key={`${photo.id}${i}`}
            src={photo.src}
            alt=""
            className={cn(layer, 'object-cover', !(isOpen && p === active) && 'opacity-0')}
            style={{ clipPath: clip(pill), ...delay(i) }}
          />
        )),
      )}
      <figcaption className="sr-only">{photos[active].alt}</figcaption>
    </figure>
  )
}
