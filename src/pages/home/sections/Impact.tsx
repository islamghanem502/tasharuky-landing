import type { Impact as ImpactContent } from '@/types/content'
import ClaspedHands from '@/components/brand/ClaspedHands'
import { useCountUp } from '@/hooks/useCountUp'
import { number } from '@/lib/format'

type Props = { impact: ImpactContent }

// All the figures on one white card, half over the hero's green and half on the white below (--card-lift).
// A seal with clasped hands sits on its top edge. The edge comes from the shadow alone.
export default function Impact({ impact }: Props) {
  const { ref, values } = useCountUp<HTMLUListElement>(impact.stats.map((s) => s.value))

  return (
    <section aria-labelledby="impact-title" className="relative z-10 -mt-(--card-lift)">
      <div className="wrap relative rounded-[22px] bg-white px-3 pt-9 pb-5 text-center shadow-[0_1px_3px_rgb(7_58_47/0.06),0_30px_60px_-30px_rgb(7_58_47/0.5)] sm:rounded-[30px] sm:px-8 sm:pt-12 sm:pb-8 lg:px-10">
        <span
          aria-hidden="true"
          className="absolute top-0 left-1/2 grid size-[52px] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white p-1 shadow-[0_-10px_20px_-12px_rgb(0_0_0/0.45)] sm:size-[72px] sm:p-1.5"
        >
          <span className="grid size-full place-items-center overflow-hidden rounded-full bg-paper ring-1 ring-line/70">
            <ClaspedHands className="w-[130%] max-w-none" />
          </span>
        </span>

        <h2 id="impact-title" className="font-display text-[17px] font-bold text-forest sm:text-2xl lg:text-[28px]">
          {impact.title}
        </h2>
        <p className="mt-0.5 text-xs text-muted sm:mt-1 sm:text-sm">{impact.note}</p>

        {/* 3 columns up to wide screens, then one row of 6; a faded line between columns */}
        <ul ref={ref} className="mt-5 grid grid-cols-3 gap-y-5 sm:mt-7 sm:gap-y-7 xl:grid-cols-6 xl:gap-y-0">
          {impact.stats.map((s, i) => (
            <li key={s.label} className="group relative px-1 sm:px-4">
              <span
                aria-hidden="true"
                className="absolute inset-y-1 start-0 w-px bg-linear-to-b from-transparent via-line to-transparent max-xl:group-nth-[3n+1]:hidden xl:group-first:hidden"
              />
              <p
                dir="ltr"
                className="font-display text-[clamp(1.2rem,5.2vw,1.5rem)] leading-none font-bold text-forest tabular-nums sm:text-[clamp(1.8rem,3vw,2.4rem)]"
              >
                {number(values[i])}
              </p>
              <p className="mt-1.5 text-xs/snug font-medium text-muted sm:mt-2 sm:text-[15px]">{s.label}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
