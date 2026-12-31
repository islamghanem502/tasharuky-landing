import type { Photo } from '@/types/content'

type Props = {
  photo: Photo
  sizes: string // its width on the page
  first?: boolean // seen as the page opens: loads before the rest
  className?: string
}

const copies = ({ src, widths }: Photo, type: 'avif' | 'webp') => widths?.map((w) => `${src.replace(/\.\w+$/, '')}-${w}.${type} ${w}w`).join(', ')

// A photo in the lightest format and size for the screen
export default function Picture({ photo, sizes, first, className }: Props) {
  return (
    <picture className="contents *:[source]:hidden">
      {photo.widths && <source type="image/avif" srcSet={copies(photo, 'avif')} sizes={sizes} />}
      <img
        src={photo.src}
        srcSet={copies(photo, 'webp')}
        sizes={photo.widths && sizes}
        alt={photo.alt}
        width={photo.width}
        height={photo.height}
        loading={first ? undefined : 'lazy'}
        decoding={first ? undefined : 'async'}
        fetchPriority={first ? 'high' : undefined}
        className={className}
      />
    </picture>
  )
}
