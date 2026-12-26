import type { CSSProperties } from 'react'
import type { JourneyContent } from '@/types/content'
import { fingerprint } from '@/components/brand/paths'
import SectionHeading from '@/components/shared/SectionHeading'
import { useInView } from '@/hooks/useInView'
import { cn } from '@/lib/utils'

type Props = { journey: JourneyContent }

// From kindness to people, in pills of the brand pattern that grow with every step.
// The last one is full and carries the logo's symbol. On phones they grow along the line instead of upwards.
export default function Journey({ journey }: Props) {
  const { ref, seen } = useInView<HTMLOListElement>(0.25)
  const last = journey.steps.length - 1

  return (
    <section id="journey" aria-labelledby="journey-title" className="bg-ivory section-y">
      <div className="wrap">
        <SectionHeading id="journey-title" heading={journey} />

        <ol ref={ref} className="mt-12 grid gap-9 lg:-mt-6 lg:grid-cols-4 lg:gap-8">
          {journey.steps.map((s, i) => (
            <li key={s.id} className="flex flex-col lg:justify-end">
              <span
                aria-hidden="true"
                style={{ '--grow': `${25 * (i + 1)}%`, '--rise': `${88 + i * 96}px`, transitionDelay: `${i * 0.18}s` } as CSSProperties}
                className={cn(
                  'flex h-[72px] items-center justify-end rounded-full transition-[width,height] duration-1000 ease-soft lg:w-[88px] lg:items-start',
                  seen ? 'w-[max(72px,var(--grow))] lg:h-(--rise)' : 'w-[72px] lg:h-[88px]',
                  i === last ? 'bg-crimson' : 'border-[2.5px] border-gold',
                )}
              >
                {i === last ? (
                  <svg viewBox="0 0 100 102" className="m-3 size-12 shrink-0 fill-ivory lg:size-16">
                    {fingerprint.map((d) => (
                      <path key={d} d={d} />
                    ))}
                  </svg>
                ) : (
                  <span className="m-3 size-[42px] shrink-0 rounded-[45%] bg-gold lg:m-[13px] lg:size-[57px]" />
                )}
              </span>
              <h3 className={cn('mt-5 text-lg font-bold lg:text-xl', i === last ? 'text-crimson' : 'text-ink')}>{s.title}</h3>
              <p className="mt-1.5 max-w-[22em] lg:min-h-[3.7em]">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
