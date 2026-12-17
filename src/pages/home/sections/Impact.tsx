import type { Impact as ImpactContent, Stat } from '@/types/content'
import { HandCoins, HandHeart, UsersThree, type Icon as PhosphorIcon } from '@phosphor-icons/react'
import { useCountUp } from '@/hooks/useCountUp'
import { useInView } from '@/hooks/useInView'
import { useLocale } from '@/i18n/locale'
import { money, number, plus } from '@/lib/format'
import Sapling from './Sapling'

type Props = { impact: ImpactContent }

// plain line icons, white on green
const icons: Partial<Record<Stat['icon'], PhosphorIcon>> = { people: UsersThree, parcel: HandHeart, cash: HandCoins }

// Real totals in the last card, before the footer: three figures beside the olive sapling.
// Two colors only: dark green text, green icon circles, on a light card.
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
          className="relative mt-8 flex overflow-hidden rounded-[24px] border border-line bg-paper text-forest shadow-lift sm:mt-10 sm:rounded-[32px] lg:min-h-[296px]"
        >
          {/* phones and tablets: compact rows; desktop: three columns */}
          <ul
            ref={list}
            className="grid flex-1 content-center divide-y divide-line py-3 ps-5 pe-[92px] sm:ps-8 sm:pe-[150px] lg:grid-cols-3 lg:gap-x-8 lg:divide-y-0 lg:py-12 lg:ps-12 lg:pe-0"
          >
            {impact.stats.map((s, i) => {
              const Icon = icons[s.icon] ?? HandHeart
              return (
                <li key={s.label} className="flex items-center gap-4 py-4 lg:block lg:py-0 lg:text-center">
                  <p className="flex shrink-0 items-center justify-center gap-4 lg:flex-row-reverse">
                    <span className="grid size-11 place-items-center rounded-full bg-green sm:size-12 lg:size-14">
                      <Icon aria-hidden="true" className="size-6 text-white lg:size-7" />
                    </span>
                    <span className="text-[1.6rem] leading-none font-bold tabular-nums max-lg:hidden lg:text-[clamp(2rem,3.4vw,2.75rem)]">{shown(s, i)}</span>
                  </p>
                  <hr className="mx-auto my-5 w-4/5 border-line max-lg:hidden" />
                  <div className="min-w-0">
                    <p className="text-[1.6rem] leading-none font-bold tabular-nums lg:hidden">{shown(s, i)}</p>
                    <h3 className="mt-1.5 text-[15px] font-bold text-green-ink lg:mt-0 lg:text-lg lg:text-forest">{s.label}</h3>
                    <p className="mx-auto mt-1 max-w-[18em] text-sm text-muted max-sm:hidden lg:text-[15px]">{s.text}</p>
                  </div>
                </li>
              )
            })}
          </ul>

          <Sapling
            seen={seen}
            className="absolute end-3 bottom-0 -mb-px w-[76px] sm:end-8 sm:w-[110px] lg:static lg:me-12 lg:w-[180px] lg:shrink-0 lg:self-end"
          />
        </div>
      </div>
    </section>
  )
}
