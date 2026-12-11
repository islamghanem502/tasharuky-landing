import type { Hadith } from '@/types/content'
import { useLocale } from '@/i18n/locale'
import { torn } from '@/lib/torn'

type Props = { hadith: Hadith }

// Torn paper shapes
const sheet = torn({ top: true, bottom: true }, { seed: 11, depth: 9, steps: 64 })
const label = torn({ left: true, right: true, bottom: true }, { seed: 5, depth: 6, steps: 14 })

// Hadith on torn paper
export default function HadithCard({ hadith }: Props) {
  const [before, after] = hadith.text.split(hadith.highlight)
  const { t } = useLocale()

  return (
    <section aria-label={t.charityVirtue} className="bg-white pt-(--section-y)">
      <figure className="wrap relative max-w-[880px] pt-5">
        {/* contact shadow under the sheet */}
        <span aria-hidden="true" className="absolute inset-x-[8%] -bottom-2 h-8 rounded-[50%] bg-[rgb(60_40_20/0.22)] blur-xl" />

        <figcaption
          className="absolute inset-x-0 top-0 z-10 mx-auto w-fit max-w-[calc(100%-2rem)] -rotate-[1.5deg] bg-earth px-5 text-center text-balance pt-2 pb-3 font-naskh text-[15px] font-bold text-cream drop-shadow-[0_3px_3px_rgb(40_25_15/0.25)] sm:px-7 sm:pt-2.5 sm:pb-3.5 sm:text-lg"
          style={{ clipPath: label }}
        >
          {hadith.narrator}
        </figcaption>

        <div className="relative -rotate-[0.4deg] [filter:drop-shadow(0_1px_1px_rgb(60_40_20/0.18))_drop-shadow(0_10px_14px_rgb(60_40_20/0.12))]">
          <div
            className="relative bg-[radial-gradient(ellipse_at_center,#fbf6ea_45%,#f3e8d3_85%,#eadbbf)] px-6 pt-11 pb-7 text-center sm:px-16 sm:pt-14 sm:pb-9 max-sm:en:pt-16"
            style={{ clipPath: sheet }}
          >
            {/* aged paper: grain and soft stains */}
            <span aria-hidden="true" className="grain absolute inset-0 opacity-40" />
            <span
              aria-hidden="true"
              className="absolute inset-0 bg-[radial-gradient(circle_at_12%_20%,rgb(160_120_70/0.08),transparent_30%),radial-gradient(circle_at_88%_78%,rgb(160_120_70/0.07),transparent_28%)]"
            />
            {/* margin marks */}
            <span aria-hidden="true" className="absolute start-6 top-11 h-12 w-0.5 rounded bg-ink/45 sm:start-10 sm:top-14" />
            <span aria-hidden="true" className="absolute end-6 bottom-10 h-8 w-0.5 rounded bg-ink/45 sm:end-10" />

            <blockquote className="relative font-naskh text-[18px] leading-[1.95] font-bold text-ink sm:text-[26px] sm:leading-[2] en:text-[17px] en:leading-[1.65] en:font-normal sm:en:text-[23px] sm:en:leading-[1.6]">
              {before}
              <span className="font-bold text-rust">{hadith.highlight}</span>
              {after}
            </blockquote>
            <p className="relative mt-3 text-[13px] font-medium text-muted sm:mt-4 sm:text-sm">{hadith.source}</p>
          </div>
        </div>
      </figure>
    </section>
  )
}
