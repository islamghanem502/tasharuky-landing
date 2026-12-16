import type { Impact as ImpactContent, Stat } from '@/types/content'
import BrandIcon from '@/components/shared/BrandIcon'
import { useCountUp } from '@/hooks/useCountUp'
import { useInView } from '@/hooks/useInView'
import { useLocale } from '@/i18n/locale'
import { money, number, plus } from '@/lib/format'
import Sapling from './Sapling'

type Props = { impact: ImpactContent }

// Real totals in the last card, before the footer: three figures beside the olive sapling.
// Two colors only: dark green text, green icon circles.
export default function Impact({ impact }: Props) {
  const { dir } = useLocale()
  const { ref, seen } = useInView<HTMLDivElement>(0.4)
  const { ref: list, values } = useCountUp<HTMLUListElement>(impact.stats.map((s) => s.value))
  const shown = (s: Stat, i: number) => (s.money ? money(values[i]) : s.plus ? plus(values[i], dir) : number(values[i]))

  return (
    <section id="impact" aria-labelledby="impact-title" className="section-y bg-white">
      <div className="wrap">
        <div className="mx-auto max-w-[40em] text-center">
          <h2 id="impact-title" className="text-[clamp(1.6rem,3vw,2.5rem)] leading-tight font-bold text-balance text-forest">
            {impact.title}
          </h2>
          <p className="mt-3 text-[15px] text-balance text-muted sm:text-[17px]">{impact.note}</p>
        </div>

        <div
          ref={ref}
          className="mt-8 flex flex-col overflow-hidden rounded-[26px] border border-line bg-paper shadow-lift sm:mt-10 sm:rounded-[32px] lg:min-h-[296px] lg:flex-row"
        >
          <ul ref={list} className="grid flex-1 content-center gap-y-8 px-6 pt-9 sm:px-10 sm:pt-11 md:grid-cols-3 md:gap-x-8 lg:py-12 lg:ps-12 lg:pe-0">
            {impact.stats.map((s, i) => (
              <li key={s.label} className="text-center">
                <p className="flex items-center justify-center gap-4">
                  <span className="text-[clamp(2rem,3.4vw,2.75rem)] leading-none font-bold text-forest tabular-nums">{shown(s, i)}</span>
                  <span className="grid size-14 shrink-0 place-items-center rounded-full bg-green text-white">
                    <BrandIcon name={s.icon} className="size-7 [&_[opacity]]:fill-white [&_[opacity]]:opacity-30" />
                  </span>
                </p>
                <hr className="mx-auto my-5 w-4/5 border-line" />
                <h3 className="text-lg font-bold text-forest">{s.label}</h3>
                <p className="mx-auto mt-1 max-w-[18em] text-[15px] text-muted">{s.text}</p>
              </li>
            ))}
          </ul>

          <Sapling seen={seen} className="-mb-px w-[96px] shrink-0 self-end me-6 sm:w-[130px] sm:me-10 lg:w-[180px] lg:me-12" />
        </div>
      </div>
    </section>
  )
}
