import type { Impact as ImpactContent } from '@/types/content'
import DrawnHeart from '@/components/brand/DrawnHeart'
import { useCountUp } from '@/hooks/useCountUp'
import { useInView } from '@/hooks/useInView'
import { useLocale } from '@/i18n/locale'
import { money, number, plus } from '@/lib/format'
import Sapling from './Sapling'

type Props = { impact: ImpactContent }

// Real totals before the footer, on a deep green band for contrast: a white card with one sentence,
// the figures large inside it, beside the olive sapling.
export default function Impact({ impact }: Props) {
  const { dir } = useLocale()
  const { ref, seen } = useInView<HTMLDivElement>(0.4)
  const { ref: line, values } = useCountUp<HTMLParagraphElement>(impact.stats.map((s) => s.value))
  const shown = (i: number) => {
    const s = impact.stats[i]
    return s.money ? money(values[i]) : s.plus ? plus(values[i], dir) : number(values[i])
  }

  // {0}, {1}, {2} in the sentence become the counting figures
  const parts = impact.sentence.split(/\{(\d)\}/)

  return (
    <section id="impact" aria-labelledby="impact-title" className="sheet section-y bg-deep [--title:var(--color-white)]">
      <div className="wrap">
        <h2 id="impact-title" className="section-title text-center">
          {impact.title} <DrawnHeart className="ms-1 -rotate-12 ltr:rotate-12 [&>path:last-child]:stroke-green-light" />
        </h2>

        <div
          ref={ref}
          className="mx-auto mt-8 flex max-w-[760px] items-end gap-4 overflow-hidden rounded-[22px] border border-line bg-white ps-6 pt-6 shadow-[0_24px_50px_-24px_rgb(0_0_0/0.45)] sm:mt-10 sm:gap-8 sm:ps-9 sm:pt-8"
        >
          <div className="flex-1 pb-6 sm:pb-8">
            <p className="text-[13px] font-bold text-muted sm:text-sm">{impact.note}</p>
            <p ref={line} className="mt-1.5 text-[clamp(1.05rem,2.2vw,1.4rem)] leading-[1.85] font-bold text-ink">
              {parts.map((part, i) =>
                i % 2 ? (
                  <b key={i} className="text-[1.4em] leading-none font-extrabold text-gold-ink tabular-nums">
                    {shown(Number(part))}
                  </b>
                ) : (
                  part
                ),
              )}
            </p>
          </div>
          <Sapling seen={seen} className="-mb-px w-[64px] shrink-0 self-end sm:me-6 sm:w-[96px]" />
        </div>
      </div>
    </section>
  )
}
