import type { Impact as ImpactContent } from '@/types/content'
import DrawnHeart from '@/components/brand/DrawnHeart'
import BrandIcon from '@/components/shared/BrandIcon'
import { useCountUp } from '@/hooks/useCountUp'
import { useLocale } from '@/i18n/locale'
import { plus } from '@/lib/format'

type Props = { impact: ImpactContent }

// Figures card, half over the hero
export default function Impact({ impact }: Props) {
  const { dir } = useLocale()
  const { ref, values } = useCountUp<HTMLUListElement>(impact.stats.map((s) => s.value))

  return (
    <section aria-labelledby="impact-title" className="relative z-10 -mt-(--card-lift)">
      <div className="wrap rounded-[20px] bg-white px-5 py-6 shadow-[0_1px_3px_rgb(7_58_47/0.06),0_30px_70px_-30px_rgb(7_58_47/0.5)] sm:rounded-[24px] sm:px-9 sm:py-8 lg:px-11">
        <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
          <h2 id="impact-title" className="font-display text-xl font-bold text-forest sm:text-2xl lg:text-[28px]">
            {impact.title} <DrawnHeart className="ms-0.5" />
          </h2>
          <p className="text-[13px] text-muted sm:text-sm">{impact.note}</p>
        </div>

        {/* 2 columns on phones, 4 from tablets */}
        <ul ref={ref} className="mt-5 grid grid-cols-2 gap-y-6 border-t border-line pt-5 sm:mt-6 sm:grid-cols-4 sm:pt-6 lg:mt-7 lg:pt-7">
          {impact.stats.map((s, i) => (
            <li
              key={s.label}
              className="flex items-center gap-2.5 border-line max-sm:even:border-s max-sm:even:ps-3 sm:not-first:border-s sm:not-first:ps-5 sm:gap-3 lg:gap-4 lg:not-first:ps-6"
            >
              <span className="grid size-9 shrink-0 place-items-center rounded-[10px] bg-forest-soft sm:size-10 sm:rounded-xl lg:size-12 lg:rounded-[14px]">
                <BrandIcon name={s.icon} className="size-5 text-forest sm:size-[22px] lg:size-[26px]" />
              </span>
              <div>
                <p className="font-display text-[clamp(1.3rem,2.6vw,2.3rem)] leading-none font-bold text-forest tabular-nums">{plus(values[i], dir)}</p>
                <p className="mt-1 text-xs/snug font-medium sm:mt-1.5 text-muted sm:text-[15px]">{s.label}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
