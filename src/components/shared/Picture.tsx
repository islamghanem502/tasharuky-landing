import type { Photo } from '@/types/content'

type Props = {
  photo: Photo
  sizes: string // its width on the page
  first?: boolean // seen as the page opens: loads before the rest
  className?: string
}

// A photo in the smallest size that stays sharp on the screen
export default function Picture({ photo, sizes, first, className }: Props) {
  const { src, widths, alt, width, height } = photo

  return (
    <img
      src={src}
      srcSet={widths?.map((w) => `${src.replace('.webp', '')}-${w}.webp ${w}w`).join(', ')}
      sizes={widths && sizes}
      alt={alt}
      width={width}
      height={height}
      loading={first ? undefined : 'lazy'}
      decoding={first ? undefined : 'async'}
      fetchPriority={first ? 'high' : undefined}
      className={className}
    />
  )
}
