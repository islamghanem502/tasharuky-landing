import { useState } from 'react'
import type { ValuesContent } from '@/types/content'
import { fingerprint } from '@/components/brand/paths'
import SectionHeading from '@/components/shared/SectionHeading'
import { cn } from '@/lib/utils'

type Props = { values: ValuesContent }

// The seven values, one per ridge of the logo's fingerprint. Pointing at a ridge or choosing a value lights both.
export default function Values({ values }: Props) {
  const [active, setActive] = useState(0)
  const value = values.list[active]

  return (
    <section id="values" aria-labelledby="values-title" className="bg-blue section-y text-ivory [--focus:var(--color-gold)]">
      <div className="wrap grid items-center gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
        <div>
          <SectionHeading id="values-title" heading={values} dark />

          <ul className="mt-9 flex flex-wrap gap-2.5">
            {values.list.map((v, i) => (
              <li key={v.id}>
                <button
                  type="button"
                  aria-pressed={i === active}
                  onClick={() => setActive(i)}
                  onMouseEnter={() => setActive(i)}
                  className="h-12 cursor-pointer rounded-full px-5 text-base font-semibold ring-[1.5px] ring-ivory/35 transition-colors duration-300 ring-inset aria-pressed:bg-gold aria-pressed:text-ink aria-pressed:ring-gold"
                >
                  {v.title}
                </button>
              </li>
            ))}
          </ul>

          {/* two lines of room, so the page does not jump */}
          <p aria-live="polite" className="mt-7 min-h-[3.7em] max-w-[26em] text-xl leading-[1.85] font-medium sm:text-2xl/[1.85] en:leading-normal">
            {value.text}
          </p>
        </div>

        <svg aria-hidden="true" viewBox="0 0 100 102" className="mx-auto w-full max-w-[300px] max-lg:order-first sm:max-w-[380px] lg:max-w-[480px]">
          {fingerprint.map((d, i) => (
            <path
              key={d}
              d={d}
              onMouseEnter={() => setActive(i)}
              className={cn('transition-[fill] duration-500', i === active ? 'fill-gold' : 'fill-ivory/20')}
            />
          ))}
        </svg>
      </div>
    </section>
  )
}
