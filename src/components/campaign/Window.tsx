import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

type Props = { open: boolean; children: ReactNode } // children: the photo behind the shutters

const shutter =
  'absolute inset-y-0 h-full w-1/2 transition-transform duration-[1400ms] ease-soft backface-visible group-hover/card:duration-700 motion-reduce:transition-none'

// The yellow window of the hero around a photo. Its shutters open to the sides.
// Files in /images/window are cut from the hero picture. Percents: the opening inside frame.webp (824 x 728).
export default function Window({ open, children }: Props) {
  return (
    <div className="relative aspect-[824/728] window-shadow">
      <div className="absolute top-[14.4%] right-[15%] bottom-[14.1%] left-[15%] overflow-hidden bg-ink">
        {children}
        {/* the frame is deep: it shades the photo from the top and the left */}
        <span className="absolute inset-0 shadow-[inset_10px_14px_18px_-4px_rgb(6_18_26/0.7)]" />
      </div>
      <img src="/images/window/frame.webp" alt="" width={824} height={728} loading="lazy" className="absolute inset-0 size-full" />

      <div className="absolute top-[14.8%] right-[15.3%] bottom-[14.4%] left-[15.2%] perspective-[900px]">
        <img
          src="/images/window/shutter-left.webp"
          alt=""
          width={248}
          height={649}
          loading="lazy"
          className={cn(shutter, 'left-0 origin-left', open && '-rotate-y-128 group-hover/card:-rotate-y-142')}
        />
        <img
          src="/images/window/shutter-right.webp"
          alt=""
          width={243}
          height={647}
          loading="lazy"
          className={cn(shutter, 'right-0 origin-right', open && 'rotate-y-128 group-hover/card:rotate-y-142')}
        />
      </div>
    </div>
  )
}
