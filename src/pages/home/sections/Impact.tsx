import type { Impact as ImpactContent } from '@/types/content'
import { useCountUp } from '@/hooks/useCountUp'
import { number } from '@/lib/format'

type Props = { impact: ImpactContent }

// The live site's counters on a white card, half over the hero's green and half on the white below (--card-lift).
export default function Impact({ impact }: Props) {
  const { ref, values } = useCountUp<HTMLUListElement>(impact.stats.map((s) => s.value))

  return (
    <section aria-labelledby="impact-title" className="relative z-10 -mt-(--card-lift)">
      <div className="wrap grid gap-y-5 rounded-[20px] bg-white px-5 py-6 shadow-[0_30px_70px_-30px_rgb(7_58_47/0.45)] ring-1 ring-line/70 sm:rounded-[24px] sm:px-9 sm:py-7 lg:grid-cols-[1fr_auto] lg:items-center lg:gap-x-12 lg:px-11 lg:py-8">
        <div>
          <h2 id="impact-title" className="font-display text-xl font-bold text-forest sm:text-2xl lg:text-[28px]">
            {impact.title}
          </h2>
          <p className="mt-1 text-[13px] text-muted sm:text-sm">{impact.note}</p>
        </div>

        <ul ref={ref} className="grid grid-cols-2 gap-x-5 sm:flex sm:gap-x-0">
          {impact.stats.map((s, i) => (
            <li key={s.label} className="sm:border-s sm:border-line sm:px-10 sm:first:border-s-0 sm:first:ps-0 lg:first:border-s lg:first:ps-10 lg:last:pe-0">
              <p dir="ltr" className="text-end font-display text-[clamp(2rem,4.4vw,3.6rem)] leading-none font-bold text-forest tabular-nums">
                {number(values[i])}
              </p>
              <p className="mt-2 text-[14px] font-medium text-muted sm:text-[15px]">{s.label}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
