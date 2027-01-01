import Picture from '@/components/shared/Picture'
import type { Photo } from '@/types/content'

type Props = { photo: Photo; sizes: string; first?: boolean } // sizes, first: as in Picture

// Photo of a campaign. Pointing at its `group/card` brings it closer and a band of light passes over it.
export default function CampaignPhoto(props: Props) {
  return (
    <div className="photo-sweep isolate">
      <Picture {...props} className="aspect-3/2 w-full object-cover transition-[scale] duration-700 ease-soft group-hover/card:scale-[1.04]" />
    </div>
  )
}
