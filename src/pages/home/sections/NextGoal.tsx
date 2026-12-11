import type { NextGoal as NextGoalContent } from '@/types/content'
import Underline from '@/components/brand/Underline'
import Button from '@/components/shared/Button'
import { useInView } from '@/hooks/useInView'
import { money, number } from '@/lib/format'
import { cn } from '@/lib/utils'

type Props = { goal: NextGoalContent }

// The brand drop on a 200x300 box
const drop = 'M100 0C100 0 0 128.6 0 200A100 100 0 0 0 200 200C200 128.6 100 0 100 0Z'
const dropMask = `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 300" preserveAspectRatio="none"><path d="${drop}"/></svg>`)}")`

// Last call: the drop is the goal meter, the photo regains its colors as it fills
export default function NextGoal({ goal }: Props) {
  const { ref, seen } = useInView<HTMLDivElement>(0.35)
  const { raised, target } = goal.funding
  const pct = Math.min(100, Math.round((raised / target) * 100))
  const families = { reached: Math.floor(raised / goal.perFamily), total: Math.round(target / goal.perFamily) }

  return (
    <section id="next-goal" aria-labelledby="goal-title" className="relative isolate bg-forest text-white">
      <div aria-hidden="true" className="grain absolute inset-0 -z-10" />

      <div
        ref={ref}
        className="wrap grid grid-cols-[1fr_auto] gap-x-5 gap-y-6 pt-12 pb-4 sm:gap-x-8 sm:pt-16 lg:grid-cols-[minmax(0,38rem)_auto] lg:grid-rows-[1fr_auto_auto_auto_auto_1fr] lg:justify-center lg:gap-x-24 lg:gap-y-0 lg:pt-20 xl:gap-x-28"
      >
        <div className="col-span-2 lg:col-span-1 lg:row-start-2">
          <p className="text-[13px] font-bold text-soil sm:text-sm">{goal.lead}</p>
          <h2 id="goal-title" className="mt-2 font-display text-[clamp(1.8rem,3.8vw,3.1rem)] leading-tight font-bold">
            {goal.title} <Underline className="fill-soil">{goal.accent}</Underline>
          </h2>
        </div>

        <p className="col-span-2 row-start-3 max-w-[34em] text-[15px] text-white/75 sm:text-base lg:col-span-1 lg:row-start-3 lg:mt-4">{goal.text}</p>

        {/* numbers, beside the drop on phones */}
        <dl className="row-start-2 self-center lg:row-start-4 lg:mt-7 sm:flex sm:items-end sm:gap-10">
          <div>
            <dt className="text-[13px] text-white/65 sm:text-sm">جُمع حتى الآن</dt>
            <dd className="mt-1 text-[clamp(1.9rem,4.2vw,2.8rem)] leading-none font-bold">{money(raised)}</dd>
            <dd className="mt-1.5 text-[13px] text-white/65 sm:text-sm">من هدف {money(target)}</dd>
          </div>
          <div className="mt-5 border-t border-white/15 pt-4 sm:mt-0 sm:border-t-0 sm:border-s sm:ps-10 sm:pt-0">
            <dt className="text-[13px] text-white/65 sm:text-sm">أسر ضمنّا سلّتها</dt>
            <dd className="mt-1 text-[clamp(1.3rem,2.6vw,1.8rem)] leading-none font-bold">
              {number(families.reached)} <span className="text-[0.6em] font-medium text-white/65">من {number(families.total)}</span>
            </dd>
          </div>
        </dl>

        <div className="col-span-2 row-start-4 flex flex-wrap gap-3 lg:col-span-1 lg:row-start-5 lg:mt-8">
          <Button href={goal.donateHref} variant="light" className="max-sm:flex-1">
            {goal.donateLabel}
          </Button>
          <Button href={goal.secondary.href} variant="ghost" icon={null} className="max-sm:flex-1">
            {goal.secondary.label}
          </Button>
        </div>

        <Meter
          goal={goal}
          pct={pct}
          seen={seen}
          className="col-start-2 row-start-2 w-[132px] sm:w-[180px] lg:row-span-6 lg:row-start-1 lg:w-[290px] lg:self-center xl:w-[310px]"
        />
      </div>
    </section>
  )
}

type MeterProps = { goal: NextGoalContent; pct: number; seen: boolean; className?: string }

// Grey photo in a drop; the funded part below the waterline is in color
function Meter({ goal, pct, seen, className }: MeterProps) {
  const fill = seen ? pct : 0
  const move = 'transition-[clip-path,bottom] duration-[1.8s] delay-200 ease-soft motion-reduce:transition-none'

  return (
    <figure className={cn('relative aspect-[2/3] shrink-0', className)}>
      <progress className="sr-only" value={pct} max={100} aria-label="ما جُمع من الهدف" />

      {/* offset outline */}
      <svg
        aria-hidden="true"
        viewBox="0 0 200 300"
        className="absolute inset-0 size-full translate-x-2 -translate-y-2 overflow-visible lg:translate-x-3 lg:-translate-y-3"
      >
        <path d={drop} fill="none" strokeWidth={1.5} vectorEffect="non-scaling-stroke" className="stroke-soil" />
      </svg>

      <div
        className="absolute inset-0 overflow-hidden"
        style={{ maskImage: dropMask, WebkitMaskImage: dropMask, maskSize: '100% 100%', WebkitMaskSize: '100% 100%' }}
      >
        <img src={goal.image.src} alt={goal.image.alt} width={640} height={960} loading="lazy" className="size-full object-cover brightness-[.7] grayscale" />
        <div aria-hidden="true" className="absolute inset-0 bg-forest-deep/45" />
        <img
          src={goal.image.src}
          alt=""
          width={640}
          height={960}
          loading="lazy"
          style={{ clipPath: `inset(${100 - fill}% 0 0 0)` }}
          className={cn('absolute inset-0 size-full object-cover', move)}
        />
        {/* water surface */}
        <div aria-hidden="true" style={{ bottom: `${fill}%` }} className={cn('absolute inset-x-0 h-3 translate-y-1/2 lg:h-4', move)}>
          <svg viewBox="0 0 400 20" preserveAspectRatio="none" className="h-full w-[200%] motion-safe:animate-wave">
            <path d="M0 10Q25 3 50 10T100 10T150 10T200 10T250 10T300 10T350 10T400 10V20H0Z" className="fill-white/20" />
            <path
              d="M0 10Q25 3 50 10T100 10T150 10T200 10T250 10T300 10T350 10T400 10"
              fill="none"
              strokeWidth={1.5}
              vectorEffect="non-scaling-stroke"
              className="stroke-white"
            />
          </svg>
        </div>
      </div>

      {/* percent on the waterline */}
      <span
        aria-hidden="true"
        style={{ bottom: `calc(${fill}% + 12px)` }}
        className={cn(
          'absolute inset-x-0 mx-auto w-fit rounded-full bg-white px-2 py-0.5 text-[12px] font-bold text-forest shadow-[0_6px_14px_-6px_rgb(0_0_0/0.5)] lg:px-2.5 lg:text-sm',
          move,
        )}
        dir="ltr"
      >
        {pct}%
      </span>
    </figure>
  )
}
