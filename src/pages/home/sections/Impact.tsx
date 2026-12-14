import type { Impact as ImpactContent, Stat } from '@/types/content'
import DrawnHeart from '@/components/brand/DrawnHeart'
import BrandIcon from '@/components/shared/BrandIcon'
import { useCountUp } from '@/hooks/useCountUp'
import { useLocale } from '@/i18n/locale'
import { number, plus } from '@/lib/format'
import { cn } from '@/lib/utils'

type Props = { impact: ImpactContent }

const tones = ['bg-mint', 'bg-coral', 'bg-mustard']

// Real totals under the hero, on the paper the hero's stand runs into.
// Cards hang like arches from md up; on phones they are rows with a round end.
export default function Impact({ impact }: Props) {
  const { dir } = useLocale()
  const { ref, values } = useCountUp<HTMLUListElement>(impact.stats.map((s) => (s.year ? 0 : s.value)))
  const shown = (s: Stat, i: number) => (s.year ? String(s.value) : s.plus ? plus(values[i], dir) : number(values[i]))

  return (
    <section aria-labelledby="impact-title" className="relative isolate bg-paper pt-12 pb-14 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24">
      {/* faint drops, fading out toward the verse below */}
      <span aria-hidden="true" className="absolute inset-0 -z-10 bg-drops [mask-image:linear-gradient(to_bottom,black_50%,transparent)]" />
      <div className="wrap grid gap-y-7 md:gap-y-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,3fr)] lg:items-center lg:gap-x-12">
        <div>
          <h2
            id="impact-title"
            className="max-w-[14em] text-[clamp(1.6rem,2.6vw,2.25rem)] leading-tight font-bold text-balance text-forest lg:en:text-[clamp(1.6rem,2.2vw,2rem)]"
          >
            {impact.title} <DrawnHeart className="ms-0.5" />
          </h2>
          <p className="mt-2 font-ruqaa text-[24px] leading-snug font-bold text-balance text-clay sm:mt-3 sm:text-[30px] en:font-hand en:text-[28px] sm:en:text-[32px]">
            {impact.note}
          </p>
        </div>

        <ul ref={ref} className="grid gap-3 md:grid-cols-3 md:gap-5">
          {impact.stats.map((s, i) => (
            <li key={s.label} className="@container">
              <div
                className={cn(
                  'flex min-h-[84px] items-center gap-4 rounded-s-[20px] rounded-e-[42px] py-2.5 ps-5 pe-2.5 text-forest',
                  'md:h-full md:min-h-[calc(50cqw+7.5rem)] md:flex-col md:rounded-t-[22px] md:rounded-b-[50cqw] md:px-4 md:pt-8 md:pb-[7cqw] md:text-center',
                  tones[i % tones.length],
                )}
              >
                <div className="flex-1 md:flex-none">
                  <p className="text-[clamp(1.75rem,3vw,2.6rem)] leading-none font-bold tabular-nums">{shown(s, i)}</p>
                  <p className="mt-1.5 text-sm/snug font-medium md:mt-2.5 md:text-[15px]">{s.label}</p>
                </div>
                <span className="grid size-16 shrink-0 place-items-center rounded-full bg-white shadow-[0_8px_20px_-10px_rgb(1_34_25/0.45)] md:mt-auto md:size-[34cqw]">
                  <BrandIcon name={s.icon} className="size-8 text-forest md:size-[46%]" />
                </span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
