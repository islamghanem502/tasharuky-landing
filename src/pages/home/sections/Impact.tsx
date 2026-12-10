import type { Impact as ImpactContent } from '@/types/content'
import LineArt from '@/components/brand/LineArt'
import { useCountUp } from '@/hooks/useCountUp'
import { number } from '@/lib/format'

type Props = { impact: ImpactContent }

// Figures on a white card that overlaps the bottom of the hero. Each one has its own line drawing.
export default function Impact({ impact }: Props) {
  const { ref, values } = useCountUp<HTMLUListElement>(impact.stats.map((s) => s.value))

  return (
    <section aria-labelledby="impact-title" className="relative z-10 -mt-20 lg:-mt-24">
      <div className="wrap rounded-[24px] bg-white px-6 py-8 shadow-[0_30px_70px_-30px_rgb(7_58_47/0.45)] ring-1 ring-line/70 sm:px-10 lg:px-12 lg:py-11">
        <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
          <h2 id="impact-title" className="font-display text-2xl font-bold text-forest lg:text-[28px]">
            {impact.title}
          </h2>
          <p className="text-sm font-medium text-muted">{impact.note}</p>
        </div>

        <ul ref={ref} className="mt-8 grid grid-cols-2 gap-x-6 gap-y-9 lg:mt-10 lg:grid-cols-4 lg:gap-0">
          {impact.stats.map((s, i) => (
            <li key={s.label} className="flex flex-col lg:border-s lg:border-line lg:ps-8 lg:first:border-s-0 lg:first:ps-0">
              <LineArt name={s.art} className="h-11 w-auto self-start text-moss" />
              <p className="mt-4 font-display text-[clamp(2.1rem,3.4vw,3rem)] leading-none font-bold text-forest tabular-nums [text-shadow:-3px_3px_0_rgb(126_193_106/0.55)]">
                <span dir="ltr">+{number(values[i])}</span>
              </p>
              <p className="mt-3 text-[15px] font-medium text-muted">{s.label}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
