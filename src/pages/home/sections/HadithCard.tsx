import type { Hadith } from '@/types/content'
import { torn } from '@/lib/torn'

type Props = { hadith: Hadith }

// Torn-paper sheets, made once at load
const sheet = torn({ top: true, bottom: true }, { seed: 11, depth: 9, steps: 64 })
const label = torn({ left: true, right: true, bottom: true }, { seed: 5, depth: 6, steps: 14 })

// A hadith on a torn sheet of paper, the narrator on a strip of earth-brown paper above it.
export default function HadithCard({ hadith }: Props) {
  const [before, after] = hadith.text.split(hadith.highlight)

  return (
    <section aria-label="من فضل الصدقة" className="bg-white pt-(--section-y)">
      <figure className="wrap relative max-w-[880px] pt-6 drop-shadow-[0_22px_36px_rgb(40_30_20/0.16)]">
        <figcaption
          className="absolute inset-x-0 top-0 z-10 mx-auto w-fit -rotate-[1.5deg] bg-earth px-6 pt-2.5 pb-3.5 font-naskh text-base sm:px-8 sm:pt-3 sm:pb-4 font-bold text-cream sm:text-xl"
          style={{ clipPath: label }}
        >
          {hadith.narrator}
        </figcaption>

        <div className="relative bg-paper px-6 pt-14 pb-10 text-center sm:px-16 sm:pt-20 sm:pb-14" style={{ clipPath: sheet }}>
          {/* hand-ruled margin marks */}
          <span aria-hidden="true" className="absolute top-14 right-6 h-16 w-0.5 rounded bg-ink/70 sm:right-10" />
          <span aria-hidden="true" className="absolute bottom-16 left-6 h-10 w-0.5 rounded bg-ink/70 sm:left-10" />

          <blockquote className="font-naskh text-[19px] leading-[2] sm:text-[30px] sm:leading-[2.1] font-bold text-ink sm:text-[30px]">
            {before}
            <span className="text-rust">{hadith.highlight}</span>
            {after}
          </blockquote>
          <p className="mt-5 text-[13px] sm:mt-6 sm:text-sm font-medium text-muted">{hadith.source}</p>
        </div>
      </figure>
    </section>
  )
}
