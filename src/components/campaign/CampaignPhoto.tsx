import type { ReactNode } from 'react'
import type { Campaign } from '@/types/content'
import PrintGauge from '@/components/campaign/PrintGauge'
import { cn } from '@/lib/utils'

type Props = { campaign: Campaign; on: boolean; className?: string; children?: ReactNode }

// The corner cut out of the photo for the print, in the curve of the identity's O: 80 square, the photo's edge rounded into it
const notch = 'M-1 103V0H0C0 14.2 7.8 22 22 22H36C64.4 22 80 37.6 80 66V80C80 94.2 87.8 102 102 102V103Z'

// A campaign's photo, and what goes over it (`children`). Its lower corner is cut out, and the campaign's print is stamped into the gap.
// Pointing at the card brings the photo a touch closer, and a soft light spreads over it from the print (`touch-light` in globals.css)
export default function CampaignPhoto({ campaign, on, className, children }: Props) {
  const { src, alt } = campaign.photo

  return (
    <div className={cn('relative', className)}>
      <div className="touch-light overflow-hidden o-corners-26">
        <img
          src={src}
          alt={alt}
          width={840}
          height={560}
          loading="lazy"
          className="aspect-5/3 w-full object-cover transition-[scale] duration-700 ease-soft group-hover/card:scale-[1.02] motion-reduce:transition-none"
        />
      </div>
      {children}
      {/* the card's own colour, over the photo */}
      <svg
        aria-hidden="true"
        viewBox="0 0 102 102"
        className="absolute end-0 bottom-0 size-[90.7px] overflow-visible fill-ivory ltr:-scale-x-100 @min-[318px]:size-[102px]"
      >
        <path d={notch} />
      </svg>
      <PrintGauge campaign={campaign} on={on} className="absolute end-0 bottom-0 size-16 @min-[318px]:size-18" />
    </div>
  )
}
