import type { Photo } from '@/types/content'

type Props = {
  photo: Photo
  sizes?: string // its width on the page, when it has a small copy
  first?: boolean // seen as the page opens: loads before the rest
  className?: string
}

// A photo as it is. Large ones also have a small copy, for small screens.
export default function Picture({ photo, sizes, first, className }: Props) {
  const { src, small, alt, width, height } = photo

  return (
    <img
      src={src}
      srcSet={small ? `${src.replace('.webp', '-800.webp')} 800w, ${src} ${width}w` : undefined}
      sizes={small ? sizes : undefined}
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
