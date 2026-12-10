import type { Impact as ImpactContent } from '@/types/content'
import { useCountUp } from '@/hooks/useCountUp'
import { number } from '@/lib/format'

type Props = { impact: ImpactContent }

// All the figures on one white card, half over the hero's green and half on the white below (--card-lift).
export default function Impact({ impact }: Props) {
  const { ref, values } = useCountUp<HTMLUListElement>(impact.stats.map((s) => s.value))

  return (
    <section aria-labelledby="impact-title" className="relative z-10 -mt-(--card-lift)">
      <div className="wrap rounded-[20px] bg-white px-5 py-6 shadow-[0_30px_70px_-30px_rgb(7_58_47/0.45)] ring-1 ring-line/70 sm:rounded-[24px] sm:px-9 sm:py-8 lg:px-11">
        <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
          <h2 id="impact-title" className="font-display text-xl font-bold text-forest sm:text-2xl lg:text-[28px]">
            {impact.title}
          </h2>
          <p className="text-[13px] text-muted sm:text-sm">{impact.note}</p>
        </div>

        {/* 2 columns on phones, 3 on tablets, one row of 6 on wide screens; a line starts each column after the first */}
        <ul ref={ref} className="mt-6 grid grid-cols-2 gap-y-6 border-t border-line pt-6 sm:grid-cols-3 sm:gap-y-7 lg:mt-7 lg:pt-7 xl:grid-cols-6 xl:gap-y-0">
          {impact.stats.map((s, i) => (
            <li
              key={s.label}
              className="border-line max-sm:even:border-s max-sm:even:ps-4 sm:max-xl:not-[:nth-child(3n+1)]:border-s sm:max-xl:not-[:nth-child(3n+1)]:ps-6 xl:not-first:border-s xl:not-first:ps-6"
            >
              <p dir="ltr" className="text-end font-display text-[clamp(1.6rem,2.6vw,2.4rem)] leading-none font-bold text-forest tabular-nums">
                {number(values[i])}
              </p>
              <p className="mt-2 text-[13.5px] font-medium text-muted sm:text-[15px]">{s.label}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
