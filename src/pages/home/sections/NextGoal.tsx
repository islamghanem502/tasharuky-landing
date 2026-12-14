import type { NextGoal as NextGoalContent } from '@/types/content'
import Birds from '@/components/brand/Birds'
import Underline from '@/components/brand/Underline'
import Button from '@/components/shared/Button'
import { useInView } from '@/hooks/useInView'
import { useLocale } from '@/i18n/locale'
import { money, number } from '@/lib/format'
import { cn } from '@/lib/utils'

type Props = { goal: NextGoalContent }

// Last call: the next goal on a dark green card, its photo in an arch, clear of the footer
export default function NextGoal({ goal }: Props) {
  const { ref, seen } = useInView<HTMLDivElement>(0.35)
  const { t } = useLocale()
  const { raised, target } = goal.funding
  const pct = Math.min(100, Math.round((raised / target) * 100))
  const families = { reached: Math.floor(raised / goal.perFamily), total: Math.round(target / goal.perFamily) }

  return (
    <section id="next-goal" aria-labelledby="goal-title" className="bg-white pb-(--section-y)">
      <div className="wrap">
        <div
          ref={ref}
          className="grid items-center gap-x-14 gap-y-8 overflow-hidden rounded-[32px] bg-forest px-6 py-9 text-white shadow-[0_2px_6px_rgb(7_58_47/0.05),0_40px_70px_-36px_rgb(7_58_47/0.7)] [&_:focus-visible]:outline-orange sm:px-10 sm:py-12 lg:grid-cols-[minmax(0,1fr)_320px] lg:px-14 lg:py-14 xl:grid-cols-[minmax(0,1fr)_360px] xl:gap-x-24"
        >
          <div>
            <p className="flex items-center gap-2 text-[13px] font-bold text-green-light sm:text-sm">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-orange" />
              {goal.lead}
            </p>
            <h2 id="goal-title" className="mt-2 text-[clamp(1.8rem,3.8vw,3rem)] leading-tight font-bold">
              {goal.title} <Underline className="fill-orange">{goal.accent}</Underline>
            </h2>
            <p className="mt-4 max-w-[34em] text-[15px] text-white/80 sm:text-base">{goal.text}</p>

            {/* thick bar on a light track, its figure inside */}
            <div className="relative mt-7 max-w-[34rem]">
              <progress className="sr-only" value={pct} max={100} aria-label={goal.title} />
              <div aria-hidden="true" className="relative h-8 overflow-hidden rounded-full bg-white/90">
                <div
                  className="h-full rounded-full bg-orange transition-[width] duration-[1.4s] ease-soft motion-reduce:transition-none"
                  style={{ width: seen ? `${pct}%` : 0 }}
                />
                <b className="absolute inset-0 grid place-items-center text-sm text-forest-deep">
                  <span dir="ltr">{pct}%</span>
                </b>
              </div>
            </div>

            <dl className="mt-4 flex max-w-[34rem] flex-wrap justify-between gap-x-6 gap-y-2 text-sm text-white/70">
              <div className="flex gap-1.5">
                <dt>{t.raised}</dt>
                <dd>
                  <b className="text-white">{money(raised)}</b> {t.of} {money(target)}
                </dd>
              </div>
              <div className="flex gap-1.5">
                <dt>{goal.familiesLabel}</dt>
                <dd>
                  <b className="text-white">{number(families.reached)}</b> {t.of} {number(families.total)}
                </dd>
              </div>
            </dl>

            <div className="mt-8 flex flex-wrap gap-3">
              <Button href={goal.donateHref} className="max-sm:grow">
                {goal.donateLabel}
              </Button>
              <Button href={goal.secondary.href} variant="outline" arrow={false} className="max-sm:grow">
                {goal.secondary.label}
              </Button>
            </div>
          </div>

          <Arch image={goal.image} seen={seen} />
        </div>
      </div>
    </section>
  )
}

type ArchProps = { image: NextGoalContent['image']; seen: boolean }

// Field photo in an arch framed in mustard, a sun behind it and birds over it
function Arch({ image, seen }: ArchProps) {
  return (
    <div
      className={cn(
        'relative mx-auto w-full max-w-[260px] transition-[translate,opacity] duration-[1.2s] ease-soft max-lg:order-first sm:max-w-[300px] lg:max-w-none',
        !seen && 'motion-safe:translate-y-8 motion-safe:opacity-0',
      )}
    >
      <span aria-hidden="true" className="absolute -end-[6%] -top-[4%] size-[34%] rounded-full bg-orange" />
      <Birds className="absolute -start-[10%] top-[6%] w-[42%] text-white/50" />
      <div className="relative rounded-t-full rounded-b-[26px] bg-mustard p-2.5">
        <img
          src={image.src}
          alt={image.alt}
          width={640}
          height={960}
          loading="lazy"
          className="aspect-[4/5] w-full rounded-t-full rounded-b-[18px] object-cover"
        />
      </div>
    </div>
  )
}
