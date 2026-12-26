import { useState } from 'react'
import { Play } from '@phosphor-icons/react'
import { useLocale } from '@/i18n/locale'

type Props = { id: string; title: string; poster: string }

// YouTube video that loads only when played: until then it is a photo and a play button
export default function VideoPlayer({ id, title, poster }: Props) {
  const { t } = useLocale()
  const [playing, setPlaying] = useState(false)

  return (
    <div className="relative aspect-video overflow-hidden o-corners-26 bg-coal">
      {playing ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
          title={title}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          className="absolute inset-0 size-full"
        />
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          aria-label={`${t.playVideo}: ${title}`}
          className="group absolute inset-0 size-full cursor-pointer [--focus:var(--color-gold)] focus-visible:-outline-offset-6"
        >
          <img
            src={poster}
            alt=""
            width={960}
            height={540}
            loading="lazy"
            className="size-full object-cover transition-[scale] duration-700 ease-soft group-hover:scale-[1.02]"
          />
          <span className="absolute inset-0 grid place-items-center bg-coal/20 transition-colors duration-300 group-hover:bg-coal/10">
            <span className="grid size-14 place-items-center o-corners-full bg-gold text-ink transition-[scale] duration-300 group-hover:scale-105 sm:size-16">
              <Play aria-hidden="true" weight="fill" className="size-6 translate-x-0.5 sm:size-7" />
            </span>
          </span>
        </button>
      )}
    </div>
  )
}
