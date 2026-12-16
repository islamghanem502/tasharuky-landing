import type { Impact as ImpactContent, Stat } from '@/types/content'
import BrandIcon from '@/components/shared/BrandIcon'
import { useCountUp } from '@/hooks/useCountUp'
import { useLocale } from '@/i18n/locale'
import { money, number, plus } from '@/lib/format'

type Props = { impact: ImpactContent }

// Real totals in one white panel over the hero's bottom edge: title, then three figures with lines between
export default function Impact({ impact }: Props) {
  const { dir } = useLocale()
  const { ref, values } = useCountUp<HTMLUListElement>(impact.stats.map((s) => s.value))
  const shown = (s: Stat, i: number) => (s.money ? money(values[i]) : s.plus ? plus(values[i], dir) : number(values[i]))

  return (
    <section aria-labelledby="impact-title" className="relative z-10 bg-white">
      <div className="wrap -mt-16 grid gap-6 rounded-[24px] bg-white p-6 shadow-lift ring-1 ring-forest/5 sm:-mt-20 sm:rounded-[28px] sm:p-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,3fr)] lg:items-center lg:gap-10 lg:p-10">
        <div>
          <h2 id="impact-title" className="text-[clamp(1.35rem,2.2vw,1.85rem)] leading-snug font-bold text-balance text-forest">
            {impact.title}
          </h2>
          <p className="mt-1 text-[15px] text-muted">{impact.note}</p>
        </div>

        <ul ref={ref} className="grid gap-4 sm:grid-cols-3 sm:gap-0">
          {impact.stats.map((s, i) => (
            <li
              key={s.label}
              className="flex items-center gap-4 not-first:border-t not-first:border-line not-first:pt-4 sm:flex-col sm:items-start sm:gap-3 sm:px-6 sm:not-first:border-s sm:not-first:border-t-0 sm:not-first:pt-0 sm:first:ps-0 lg:px-8"
            >
              <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-green-pale">
                <BrandIcon name={s.icon} className="size-6 text-green-ink" />
              </span>
              <div>
                <p className="text-[clamp(1.6rem,2.6vw,2.25rem)] leading-none font-bold text-forest tabular-nums">{shown(s, i)}</p>
                <p className="mt-1.5 text-sm text-muted">{s.label}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
