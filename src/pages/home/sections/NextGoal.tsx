import type { NextGoal as NextGoalContent } from '@/types/content'
import Underline from '@/components/brand/Underline'
import Button from '@/components/shared/Button'
import { useInView } from '@/hooks/useInView'
import { useLocale } from '@/i18n/locale'
import { money, number, percent } from '@/lib/format'
import { cn } from '@/lib/utils'

type Props = { goal: NextGoalContent }

// Drop shape on a 200x300 box
const drop = 'M100 0C100 0 0 128.6 0 200A100 100 0 0 0 200 200C200 128.6 100 0 100 0Z'
const dropMask = `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 300" preserveAspectRatio="none"><path d="${drop}"/></svg>`)}")`

// Last call: a card with the next goal beside a field photo in a drop, clear of the footer
export default function NextGoal({ goal }: Props) {
  const { ref, seen } = useInView<HTMLDivElement>(0.35)
  const { t } = useLocale()
  const { raised, target } = goal.funding
  const pct = Math.min(100, Math.round((raised / target) * 100))
  const families = { reached: Math.floor(raised / goal.perFamily), total: Math.round(target / goal.perFamily) }

  return (
    <section id="next-goal" aria-labelledby="goal-title" className="bg-white pb-(--section-y)">
      <div
        ref={ref}
        className="wrap grid grid-cols-[1fr_auto] gap-x-5 gap-y-6 overflow-hidden rounded-[22px] border border-line bg-green-pale px-5 py-8 shadow-lift sm:gap-x-8 sm:rounded-[28px] sm:px-10 sm:py-12 lg:grid-cols-[minmax(0,38rem)_auto] lg:grid-rows-[1fr_auto_auto_auto_auto_1fr] lg:justify-center lg:gap-x-20 lg:gap-y-0 lg:px-14 lg:py-14 xl:gap-x-28"
      >
        <div className="col-span-2 lg:col-span-1 lg:row-start-2">
          <p className="text-[13px] font-bold text-green-ink sm:text-sm">{goal.lead}</p>
          <h2 id="goal-title" className="mt-2 text-[clamp(1.8rem,3.8vw,3.1rem)] leading-tight font-bold text-forest">
            {goal.title} <Underline className="fill-orange">{goal.accent}</Underline>
          </h2>
        </div>

        <p className="col-span-2 row-start-3 max-w-[34em] text-[15px] text-ink/80 sm:text-base lg:col-span-1 lg:row-start-3 lg:mt-4">{goal.text}</p>

        {/* numbers, beside the drop on phones */}
        <dl className="row-start-2 self-center lg:row-start-4 lg:mt-7 sm:flex sm:items-end sm:gap-10">
          <div>
            <dt className="text-[13px] text-muted sm:text-sm">{t.raisedSoFar}</dt>
            <dd className="mt-1 text-[clamp(1.9rem,4.2vw,2.8rem)] leading-none font-bold text-forest">{money(raised)}</dd>
            <dd className="mt-1.5 text-[13px] text-muted sm:text-sm">{t.ofGoal(money(target), percent(pct))}</dd>
          </div>
          <div className="mt-5 border-t border-line pt-4 sm:mt-0 sm:border-t-0 sm:border-s sm:border-line sm:ps-10 sm:pt-0">
            <dt className="text-[13px] text-muted sm:text-sm">{goal.familiesLabel}</dt>
            <dd className="mt-1 text-[clamp(1.3rem,2.6vw,1.8rem)] leading-none font-bold text-forest">
              {number(families.reached)}{' '}
              <span className="text-[0.6em] font-medium text-muted">
                {t.of} {number(families.total)}
              </span>
            </dd>
          </div>
        </dl>

        <div className="col-span-2 row-start-4 flex flex-wrap gap-3 lg:col-span-1 lg:row-start-5 lg:mt-8">
          <Button href={goal.donateHref} className="max-sm:grow">
            {goal.donateLabel}
          </Button>
          <Button href={goal.secondary.href} variant="outline" arrow={false} className="max-sm:grow">
            {goal.secondary.label}
          </Button>
        </div>

        <Drop
          image={goal.image}
          seen={seen}
          className="col-start-2 row-start-2 w-[140px] sm:w-[180px] lg:row-span-6 lg:row-start-1 lg:w-[290px] lg:self-center xl:w-[310px]"
        />
      </div>
    </section>
  )
}

type DropProps = { image: NextGoalContent['image']; seen: boolean; className?: string }

// Field photo in the brand drop, an offset outline and rings at its base
function Drop({ image, seen, className }: DropProps) {
  return (
    <div
      className={cn(
        'relative shrink-0 transition-[translate,opacity] duration-[1.2s] ease-soft',
        !seen && 'motion-safe:translate-y-8 motion-safe:opacity-0',
        className,
      )}
    >
      <div aria-hidden="true" className="absolute inset-x-[4%] bottom-0 h-[16%] translate-y-1/2">
        {[0, 1.2, 2.4].map((d) => (
          <span
            key={d}
            style={{ animationDelay: `${d}s` }}
            className="absolute inset-0 rounded-[50%] border border-forest/25 opacity-0 motion-safe:animate-ripple motion-reduce:opacity-40"
          />
        ))}
      </div>
      <svg
        aria-hidden="true"
        viewBox="0 0 200 300"
        className="absolute inset-0 size-full translate-x-2 -translate-y-2 overflow-visible ltr:-translate-x-2 lg:translate-x-3 lg:-translate-y-3 lg:ltr:-translate-x-3"
      >
        <path d={drop} fill="none" strokeWidth={1.5} vectorEffect="non-scaling-stroke" className="stroke-orange" />
      </svg>
      <img
        src={image.src}
        alt={image.alt}
        width={640}
        height={960}
        loading="lazy"
        style={{ maskImage: dropMask, WebkitMaskImage: dropMask, maskSize: '100% 100%', WebkitMaskSize: '100% 100%' }}
        className="relative aspect-[2/3] w-full object-cover"
      />
    </div>
  )
}
