import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

type Props = {
  photo: { src: string; alt: string }
  className?: string // the photo: its shape and corners
  gapClassName?: string // size of the gap: the badge's, times 102/72
  children: ReactNode // the badge, set into the corner by its own classes
}

// The corner cut out of the photo, in the curve of the identity's O: 80 square for a badge of 72, the photo's edge rounded into it
const gap = 'M-1 103V0H0C0 14.2 7.8 22 22 22H36C64.4 22 80 37.6 80 66V80C80 94.2 87.8 102 102 102V103Z'

// A photo with its lower corner cut out for a badge. The gap is painted in the colour of an ivory ground.
export default function CutPhoto({ photo, className, gapClassName, children }: Props) {
  return (
    <div className="relative">
      <img src={photo.src} alt={photo.alt} loading="lazy" className={cn('w-full object-cover', className)} />
      <svg aria-hidden="true" viewBox="0 0 102 102" className={cn('absolute end-0 bottom-0 overflow-visible fill-ivory ltr:-scale-x-100', gapClassName)}>
        <path d={gap} />
      </svg>
      {children}
    </div>
  )
}
