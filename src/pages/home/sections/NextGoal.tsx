import type { NextGoal as NextGoalContent } from '@/types/content'
import Underline from '@/components/brand/Underline'
import Button from '@/components/shared/Button'
import { useInView } from '@/hooks/useInView'
import { money } from '@/lib/format'
import { cn } from '@/lib/utils'

type Props = { goal: NextGoalContent }

// The brand drop on a 200x300 box
const drop = 'M100 0C100 0 0 128.6 0 200A100 100 0 0 0 200 200C200 128.6 100 0 100 0Z'
const dropMask = `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 300" preserveAspectRatio="none"><path d="${drop}"/></svg>`)}")`

// Last call: the next goal, a field photo inside a drop rising out of a green card
export default function NextGoal({ goal }: Props) {
  const { ref, seen } = useInView<HTMLDivElement>(0.35)
  const pct = Math.min(100, Math.round((goal.funding.raised / goal.funding.target) * 100))

  return (
    <section id="next-goal" aria-labelledby="goal-title" className="bg-white pt-14 pb-(--section-y)">
      <div className="wrap">
        <div
          ref={ref}
          className="relative isolate flex flex-col items-center rounded-[28px] text-white shadow-[0_28px_50px_-28px_rgb(7_58_47/0.7)] lg:grid lg:grid-cols-[minmax(0,36rem)_auto] lg:items-stretch lg:justify-center lg:gap-20 xl:gap-28"
        >
          <div aria-hidden="true" className="absolute inset-0 -z-10 overflow-hidden rounded-[inherit] bg-forest">
            <div className="grain absolute inset-0" />
          </div>

          {/* drop: the tip rises above the card */}
          <div
            className={cn(
              'relative -mt-14 w-[190px] shrink-0 transition-[translate,opacity] duration-[1.2s] ease-soft sm:w-[220px] lg:order-2 lg:-mt-24 lg:mb-10 lg:w-[290px] lg:self-end xl:w-[310px]',
              !seen && 'motion-safe:translate-y-8 motion-safe:opacity-0',
            )}
          >
            {/* rings where the drop meets the card */}
            <div aria-hidden="true" className="absolute inset-x-[4%] bottom-0 h-[16%] translate-y-1/2">
              {[0, 1.2, 2.4].map((d) => (
                <span
                  key={d}
                  style={{ animationDelay: `${d}s` }}
                  className="absolute inset-0 rounded-[50%] border border-white/35 opacity-0 motion-safe:animate-ripple motion-reduce:opacity-40"
                />
              ))}
            </div>
            {/* offset outline */}
            <svg aria-hidden="true" viewBox="0 0 200 300" className="absolute inset-0 size-full translate-x-3 -translate-y-3 overflow-visible">
              <path d={drop} fill="none" strokeWidth={1.5} vectorEffect="non-scaling-stroke" className="stroke-soil" />
            </svg>
            <img
              src={goal.image.src}
              alt={goal.image.alt}
              width={640}
              height={960}
              loading="lazy"
              style={{ maskImage: dropMask, WebkitMaskImage: dropMask, maskSize: '100% 100%', WebkitMaskSize: '100% 100%' }}
              className="relative aspect-[2/3] w-full object-cover"
            />
          </div>

          <div className="w-full px-6 pt-7 pb-8 sm:px-10 sm:pt-9 sm:pb-10 md:w-auto md:max-w-[36rem] md:px-0 lg:order-1 lg:w-full lg:max-w-none lg:self-center lg:py-14">
            <p className="text-[13px] font-bold text-soil sm:text-sm">{goal.lead}</p>
            <h2 id="goal-title" className="mt-2 font-display text-[clamp(1.8rem,3.6vw,3rem)] leading-tight font-bold">
              {goal.title} <Underline className="fill-soil">{goal.accent}</Underline>
            </h2>
            <p className="mt-4 max-w-[34em] text-[15px] text-white/75 sm:text-base">{goal.text}</p>

            {/* funding bar, fills when in view */}
            <div className="mt-6 max-w-md">
              <p className="flex items-baseline justify-between text-[13.5px] text-white/70">
                <span>
                  <b className="text-[17px] text-white">{money(goal.funding.raised)}</b> من {money(goal.funding.target)}
                </span>
                <b className="text-white" dir="ltr">
                  {pct}%
                </b>
              </p>
              <progress className="sr-only" value={pct} max={100} aria-label="ما جُمع من الهدف" />
              <div aria-hidden="true" className="mt-3 h-2 rounded-full bg-white/12">
                <div
                  style={{ width: seen ? `${pct}%` : 0 }}
                  className="relative h-full rounded-full bg-soil transition-[width] delay-300 duration-[1.4s] ease-soft motion-reduce:transition-none"
                >
                  <svg viewBox="0 0 24 24" className="absolute -top-[8px] -left-[10px] size-[21px]">
                    <path d="M12 2.5C12 2.5 5 11.5 5 16.5A7 7 0 0 0 19 16.5C19 11.5 12 2.5 12 2.5Z" strokeWidth="2.4" className="fill-soil stroke-forest" />
                  </svg>
                </div>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <Button href={goal.donateHref} variant="light">
                {goal.donateLabel}
              </Button>
              <Button href={goal.secondary.href} variant="ghost" icon={null}>
                {goal.secondary.label}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
