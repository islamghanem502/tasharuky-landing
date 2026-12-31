import type { ReactNode } from 'react'
import type { Campaign } from '@/types/content'

type Props = { photo: Campaign['photo']; children: ReactNode }

// The corner cut out of the photo, on a 102 px grid
const notch = 'M-1 103V0H0C0 14.2 7.8 22 22 22H36C64.4 22 80 37.6 80 66V80C80 94.2 87.8 102 102 102V103Z'

// Campaign photo with a round stamp (`children`) in its cut corner
export default function CampaignPhoto({ photo, children }: Props) {
  return (
    <div className="relative">
      <div className="overflow-hidden rounded-[26px]">
        <img
          src={photo.src}
          alt={photo.alt}
          width={840}
          height={560}
          loading="lazy"
          className="aspect-5/3 w-full object-cover transition-[scale] duration-700 ease-soft group-hover/card:scale-[1.03]"
        />
      </div>
      {/* covers the corner with the colour of the card */}
      <svg aria-hidden="true" viewBox="0 0 102 102" className="absolute end-0 bottom-0 size-[102px] overflow-visible fill-cream ltr:-scale-x-100">
        <path d={notch} />
      </svg>
      <div className="absolute end-0 bottom-0 size-18">{children}</div>
    </div>
  )
}
