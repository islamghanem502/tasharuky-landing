import { useState } from 'react'
import { Play } from '@phosphor-icons/react'
import { useLocale } from '@/i18n/locale'

type Props = { id: string; title: string; poster: string }

// YouTube video that loads only when played: until then it is the campaign photo and a play button
export default function VideoPlayer({ id, title, poster }: Props) {
  const { t } = useLocale()
  const [playing, setPlaying] = useState(false)

  return (
    <div className="relative aspect-video overflow-hidden rounded-[20px] bg-charcoal shadow-card">
      {playing ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
          title={`${t.videoOf}: ${title}`}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
          className="absolute inset-0 size-full"
        />
      ) : (
        <button type="button" onClick={() => setPlaying(true)} aria-label={`${t.playVideo}: ${title}`} className="group absolute inset-0 size-full">
          <img src={poster} alt="" loading="lazy" className="size-full object-cover opacity-80 transition-opacity duration-300 group-hover:opacity-100" />
          <span className="absolute inset-0 bg-linear-to-t from-forest-deep/70 to-transparent" />
          <span className="absolute inset-0 grid place-items-center">
            <span className="grid size-16 place-items-center rounded-full bg-gold text-forest-deep shadow-lift transition-transform duration-300 group-hover:scale-110 sm:size-20 motion-reduce:transition-none">
              <Play aria-hidden="true" weight="fill" className="size-7 sm:size-8 ltr:translate-x-0.5 rtl:-translate-x-0.5" />
            </span>
          </span>
          <span className="absolute inset-x-4 bottom-3 text-start text-sm font-bold text-white">{t.watchVideo}</span>
        </button>
      )}
    </div>
  )
}
