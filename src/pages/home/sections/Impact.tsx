import type { Impact as ImpactContent } from '@/types/content'
import BrandIcon from '@/components/shared/BrandIcon'
import { useCountUp } from '@/hooks/useCountUp'
import { number } from '@/lib/format'

type Props = { impact: ImpactContent }

// Figures on a white card that rises into the bottom of the hero (--card-lift).
export default function Impact({ impact }: Props) {
  const { ref, values } = useCountUp<HTMLUListElement>(impact.stats.map((s) => s.value))

  return (
    <section aria-labelledby="impact-title" className="relative z-10 -mt-(--card-lift)">
      <div className="wrap grid gap-y-6 rounded-[20px] bg-white px-5 py-6 sm:gap-y-7 sm:rounded-[24px] sm:py-7 shadow-[0_30px_70px_-30px_rgb(7_58_47/0.45)] ring-1 ring-line/70 sm:px-9 lg:py-8 xl:grid-cols-[12.5rem_1fr] xl:items-center xl:px-10">
        <div>
          <h2 id="impact-title" className="font-display text-xl font-bold text-forest sm:text-2xl lg:text-[26px]">
            {impact.title}
          </h2>
          <p className="mt-1 text-[13px] font-medium text-muted sm:text-sm">{impact.note}</p>
        </div>

        <ul ref={ref} className="grid grid-cols-2 gap-x-4 gap-y-6 sm:gap-x-5 sm:gap-y-7 lg:grid-cols-4 lg:gap-0">
          {impact.stats.map((s, i) => {
            return (
              <li key={s.label} className="lg:border-s lg:border-line lg:ps-7 lg:first:border-s-0 lg:first:ps-0 xl:first:border-s xl:first:ps-7">
                <span className="grid size-10 place-items-center rounded-xl bg-forest-soft sm:size-12 sm:rounded-[14px] text-forest">
                  <BrandIcon name={s.icon} size={28} className="max-sm:size-[22px]" />
                </span>
                <p className="mt-3 font-display text-[clamp(1.55rem,2.6vw,2.4rem)] sm:mt-4 leading-none font-bold text-forest tabular-nums">
                  <span dir="ltr">
                    <span className="text-rust">+</span>
                    {number(values[i])}
                  </span>
                </p>
                <p className="mt-1.5 text-[13.5px] font-medium text-muted sm:mt-2 sm:text-[15px]">{s.label}</p>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
