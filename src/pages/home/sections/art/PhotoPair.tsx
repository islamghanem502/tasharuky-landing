import type { Photo } from '@/types/content'
import { cn } from '@/lib/utils'

type Props = { photos: [Photo, Photo]; className?: string }

const frame = 'absolute overflow-hidden o-corners-26 border-[6px] border-ivory bg-ivory lg:border-8'
const image = 'size-full object-cover transition-[scale] duration-700 ease-soft hover:scale-[1.02] motion-reduce:transition-none'

// Two photos, the first over a corner of the second, with two dots of the name behind them, in the two colours of the titles. Their places are the same in both languages:
// the corner that is covered is the empty one of the second photo
export default function PhotoPair({ photos: [front, back], className }: Props) {
  return (
    <div className={cn('relative aspect-[6/5]', className)}>
      <span aria-hidden="true" className="absolute top-0 right-[9%] aspect-square w-[22%] o-corners-full bg-crimson" />
      <span aria-hidden="true" className="absolute bottom-[6%] left-[14%] aspect-square w-[22%] o-corners-full bg-blue" />

      <div className={cn(frame, 'right-0 bottom-0 aspect-[4/5] w-[57%]')}>
        <img src={back.src} alt={back.alt} width={640} height={800} loading="lazy" className={image} />
      </div>
      <div className={cn(frame, 'top-[3%] left-0 aspect-square w-[58%]')}>
        <img src={front.src} alt={front.alt} width={680} height={680} loading="lazy" className={image} />
      </div>
    </div>
  )
}
