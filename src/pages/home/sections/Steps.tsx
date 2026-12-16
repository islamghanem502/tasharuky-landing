import type { CSSProperties } from 'react'
import type { Steps as StepsContent } from '@/types/content'
import Underline from '@/components/brand/Underline'
import BrandIcon from '@/components/shared/BrandIcon'
import Eyebrow from '@/components/shared/Eyebrow'
import Reveal from '@/components/shared/Reveal'
import { useInView } from '@/hooks/useInView'
import { cn } from '@/lib/utils'

type Props = { steps: StepsContent }

// How a contribution reaches a family: four steps that come in one by one, with a dashed line
// drawn to the next. A row from laptops, a timeline down the start side below that.
export default function Steps({ steps }: Props) {
  const { ref, seen } = useInView<HTMLOListElement>(0.3)
  const last = steps.items.length - 1
  const hidden = !seen && 'motion-safe:opacity-0'

  return (
    <section id="how" aria-labelledby="steps-title" className="section-y bg-green-pale">
      <div className="wrap">
        <Reveal className="max-w-[40em]">
          <Eyebrow>{steps.lead}</Eyebrow>
          <h2 id="steps-title" className="mt-2 text-[clamp(1.7rem,3.2vw,2.6rem)] leading-tight font-bold text-forest">
            {steps.title} <Underline className="fill-green">{steps.accent}</Underline>
          </h2>
          <p className="mt-4 text-[15px] text-muted sm:text-base">{steps.text}</p>
        </Reveal>

        <ol ref={ref} className="mt-10 grid gap-8 sm:mt-12 lg:grid-cols-4 lg:gap-6">
          {steps.items.map((s, i) => (
            <li key={s.title} style={{ '--d': `${0.15 + i * 0.3}s` } as CSSProperties} className="relative flex gap-5 lg:block">
              {i < last && (
                <span
                  aria-hidden="true"
                  className={cn(
                    'absolute start-8 top-[4.5rem] -bottom-6 origin-top border-s-2 border-dashed border-green/45 transition-transform delay-(--d) duration-700 ease-soft',
                    'lg:start-[4.75rem] lg:-end-4 lg:top-8 lg:bottom-auto lg:origin-right lg:border-s-0 lg:border-t-2 ltr:lg:origin-left',
                    !seen && 'max-lg:scale-y-0 lg:scale-x-0',
                  )}
                />
              )}
              <span
                className={cn(
                  'relative grid size-16 shrink-0 place-items-center rounded-full bg-white text-green-ink shadow-soft ring-1 ring-forest/5 transition-[scale,opacity] delay-(--d) duration-500 ease-soft',
                  hidden,
                  !seen && 'motion-safe:scale-75',
                )}
              >
                <BrandIcon name={s.icon} className="size-7" />
                <span className="absolute -end-1 -top-1 grid size-6 place-items-center rounded-full bg-green-ink text-[11px] font-bold text-white tabular-nums">
                  {i + 1}
                </span>
              </span>
              <div className={cn('transition-[opacity,translate] delay-(--d) duration-700 ease-soft lg:mt-5', hidden, !seen && 'motion-safe:translate-y-3')}>
                <h3 className="text-lg font-bold text-forest">{s.title}</h3>
                <p className="mt-1.5 text-[14.5px] leading-relaxed text-muted">{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
