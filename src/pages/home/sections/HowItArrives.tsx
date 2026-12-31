import { useInView } from '@/hooks/useInView'
import { cn } from '@/lib/utils'
import { Envelope, GiftBox, Pin } from '@/pages/home/sections/parts/StepDrawings'
import type { StepsContent } from '@/types/content'

const drawings = [Envelope, GiftBox, Pin]
const travel = 2.2 // seconds from the first step to the last, as in --animate-draw and --animate-send

// Through the middle of the three columns, on a 1200 x 120 grid
const wave = 'M200 60C310 140 490 140 600 60S890 -20 1000 60'

type Props = { content: StepsContent }

// Three steps on one line. An Eid envelope travels along it, and each step appears as the envelope gets there.
export default function HowItArrives({ content }: Props) {
  const { title, text, steps } = content
  const { ref, seen } = useInView<HTMLOListElement>(0.45)
  const line = { pathLength: 1, strokeDasharray: 1, fill: 'none', strokeWidth: 4 }
  const drawn = cn('stroke-yellow', seen ? 'motion-safe:animate-draw' : 'motion-safe:opacity-0')
  const sent = cn('opacity-0', seen && 'motion-safe:animate-send')

  return (
    <section id="how" aria-labelledby="how-title" className="section-y overflow-hidden bg-shade">
      <div className="wrap">
        <h2 id="how-title" className="text-[clamp(1.5625rem,2.9vw,2.25rem)] leading-[1.35] font-bold text-green sm:text-center en:leading-[1.15]">
          {title}
        </h2>
        <p className="mt-1.5 text-base/[1.8] text-pretty text-ink/80 sm:text-center en:leading-[1.65]">{text}</p>

        <ol ref={ref} className="relative mt-9 grid auto-rows-fr [--size:84px] sm:mt-11 sm:grid-cols-3 sm:[--size:clamp(6rem,9vw,7.75rem)]">
          {/* phones: a straight line between the middle of the first step and of the last */}
          <li aria-hidden="true" className="absolute start-[calc(var(--size)/2)] top-[calc(var(--size)/2)] h-2/3 sm:hidden">
            <svg viewBox="0 0 4 100" preserveAspectRatio="none" className="absolute -start-0.5 h-full w-1">
              <path d="M2 0V100" {...line} className="stroke-line" />
              <path d="M2 0V100" {...line} className={drawn} />
            </svg>
            <div className={cn('absolute inset-y-0 -start-4.5 w-9 [--down:100%]', sent)}>
              <Envelope className="-mt-4.5" />
            </div>
          </li>
          {/* wider screens: a wave */}
          <li aria-hidden="true" className="absolute inset-x-0 top-[calc(var(--size)/2)] hidden -translate-y-1/2 sm:block rtl:-scale-x-100">
            <svg viewBox="0 0 1200 120" className="w-full overflow-visible">
              <path d={wave} {...line} className="stroke-line" />
              <path d={wave} {...line} className={drawn} />
              <g className={sent} style={{ offsetPath: `path('${wave}')`, offsetRotate: '0deg' }}>
                <svg x="-26" y="-26" width="52" height="52" className="overflow-visible">
                  <Envelope />
                </svg>
              </g>
            </svg>
          </li>

          {steps.map((step, i) => {
            const Drawing = drawings[i]
            return (
              <li
                key={step.title}
                className="relative flex gap-4 pb-6 sm:flex-col sm:items-center sm:gap-3 sm:px-[clamp(0.75rem,2vw,1.75rem)] sm:pb-0 sm:text-center"
              >
                <span
                  className={cn(
                    'size-(--size) shrink-0 drop-shadow-[4px_6px_5px_rgb(84_66_30/0.35)]',
                    seen ? 'motion-safe:animate-fill' : 'motion-safe:opacity-0',
                  )}
                  style={{ animationDelay: `${(travel * i) / (steps.length - 1)}s` }}
                >
                  <Drawing />
                </span>
                <div className="max-sm:pt-3">
                  <h3 className="text-[22px]/snug font-bold text-green">{step.title}</h3>
                  <p className="mt-1 text-base/[1.8] text-pretty text-ink/80 en:leading-[1.65]">{step.text}</p>
                </div>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
