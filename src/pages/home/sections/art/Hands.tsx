import { cn } from '@/lib/utils'
import type { Photo } from '@/types/content'

type Props = { photo: Photo; className?: string }

// The hero picture, with the envelope on the centre line of the screen. The file is transparent, so the hero colour shows behind it.
// The Eid crescent is drawn around the giver's circle, in the picture's units, and goes behind his arm.
export default function Hands({ photo, className }: Props) {
  const { src, small, width, height, alt } = photo

  return (
    <div dir="ltr" className={cn('pointer-events-none w-full', className)}>
      <div className="relative left-1/2 w-(--pic) -translate-x-[49.4%]">
        <svg viewBox={`0 0 ${width} ${height}`} aria-hidden="true" className="absolute inset-0 size-full overflow-visible">
          <path d="M1540.5 101.9A296 296 0 1 0 1169.8 558.1A294 294 0 0 1 1540.5 101.9Z" className="animate-moonrise fill-gold" />
        </svg>
        <img
          src={src}
          srcSet={`${small} 1000w, ${src} ${width}w`}
          sizes="130vw"
          width={width}
          height={height}
          alt={alt}
          fetchPriority="high"
          className="relative h-auto w-full max-w-none"
        />
      </div>
    </div>
  )
}
