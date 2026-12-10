import type { Icon as PhosphorIcon } from '@phosphor-icons/react'
import { Basket, Carrot, Drop, HandHeart } from '@phosphor-icons/react'
import type { Impact as ImpactContent, Stat } from '@/types/content'
import { useCountUp } from '@/hooks/useCountUp'
import { number } from '@/lib/format'

type Props = { impact: ImpactContent }

const icons: Record<Stat['icon'], PhosphorIcon> = { family: HandHeart, water: Drop, food: Basket, veg: Carrot }

// Figures on a white card that rises into the bottom of the hero (--card-lift).
// Duotone icons: green line, soil fill.
export default function Impact({ impact }: Props) {
  const { ref, values } = useCountUp<HTMLUListElement>(impact.stats.map((s) => s.value))

  return (
    <section aria-labelledby="impact-title" className="relative z-10 -mt-(--card-lift)">
      <div className="wrap grid gap-y-7 rounded-[24px] bg-white px-6 py-7 shadow-[0_30px_70px_-30px_rgb(7_58_47/0.45)] ring-1 ring-line/70 sm:px-9 lg:py-8 xl:grid-cols-[12.5rem_1fr] xl:items-center xl:px-10">
        <div>
          <h2 id="impact-title" className="font-display text-2xl font-bold text-forest lg:text-[26px]">
            {impact.title}
          </h2>
          <p className="mt-1 text-sm font-medium text-muted">{impact.note}</p>
        </div>

        <ul ref={ref} className="grid grid-cols-2 gap-x-5 gap-y-7 lg:grid-cols-4 lg:gap-0">
          {impact.stats.map((s, i) => {
            const Icon = icons[s.icon]
            return (
              <li key={s.label} className="lg:border-s lg:border-line lg:ps-7 lg:first:border-s-0 lg:first:ps-0 xl:first:border-s xl:first:ps-7">
                <span className="grid size-12 place-items-center rounded-[14px] bg-forest-soft text-forest">
                  <Icon aria-hidden="true" size={28} weight="duotone" className="[&_[opacity]]:fill-soil [&_[opacity]]:opacity-90" />
                </span>
                <p className="mt-4 font-display text-[clamp(1.9rem,2.6vw,2.4rem)] leading-none font-bold text-forest tabular-nums">
                  <span dir="ltr">
                    <span className="text-rust">+</span>
                    {number(values[i])}
                  </span>
                </p>
                <p className="mt-2 text-[15px] font-medium text-muted">{s.label}</p>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
