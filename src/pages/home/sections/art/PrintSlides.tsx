import type { HeroPhoto } from '@/types/content'
import { useCycle } from '@/hooks/useCycle'
import { cn } from '@/lib/utils'
import PrintPhoto from './PrintPhoto'
import { stage } from './stage'

type Props = { photos: HeroPhoto[] }

const phases = [3000, 4400, 900] as const // ms: people inside the print, the photo whole, a print again

// The large print of the guide's cover, with people inside its ridges. By itself, the ridges spread until the photo is
// whole, draw back, and the next photo comes in ridge by ridge.
export default function PrintSlides({ photos }: Props) {
  const { active, phase } = useCycle(photos.length, phases, 0)

  return (
    <figure className={cn(stage, 'print-reach motion-safe:animate-reach')}>
      <PrintPhoto photos={photos} active={active} open={phase === 1} />
      <figcaption className="sr-only">{photos[active].alt}</figcaption>
    </figure>
  )
}
