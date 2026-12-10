import type { Impact as ImpactContent } from '@/types/content'
import { useCountUp } from '@/hooks/useCountUp'
import { number } from '@/lib/format'

type Props = { impact: ImpactContent }

// A row of figures at the bottom of the hero, on the same green, after Tasharuky's stats: numbers and words only.
export default function Impact({ impact }: Props) {
  const { ref, values } = useCountUp<HTMLUListElement>(impact.stats.map((s) => s.value))

  return (
    <section aria-labelledby="impact-title" className="wrap grid gap-y-6 border-t border-cream/15 py-8 lg:py-10 xl:grid-cols-[12rem_1fr] xl:items-center">
      <div>
        <h2 id="impact-title" className="font-display text-xl font-bold sm:text-2xl">
          {impact.title}
        </h2>
        <p className="mt-1 text-[13px] text-cream/60 sm:text-sm">{impact.note}</p>
      </div>

      <ul ref={ref} className="grid grid-cols-2 gap-x-4 gap-y-6 lg:grid-cols-4 lg:gap-0">
        {impact.stats.map((s, i) => (
          <li key={s.label} className="lg:border-s lg:border-cream/15 lg:ps-7 lg:first:border-s-0 lg:first:ps-0 xl:first:border-s xl:first:ps-7">
            <p className="font-display text-[clamp(1.75rem,3vw,2.6rem)] leading-none font-bold tabular-nums">
              <span dir="ltr">
                <span className="text-soil">+</span>
                {number(values[i])}
              </span>
            </p>
            <p className="mt-2 text-[13.5px] text-cream/70 sm:text-[15px]">{s.label}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}
