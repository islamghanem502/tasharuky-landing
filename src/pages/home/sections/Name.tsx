import { useState } from 'react'
import type { NameContent, WordTone } from '@/types/content'
import PillPattern from '@/components/brand/PillPattern'
import SectionHeading from '@/components/shared/SectionHeading'
import { useLocale } from '@/i18n/locale'
import { cn } from '@/lib/utils'

type Props = { name: NameContent }

// pill, and the darker disc at its foot
const tones: Record<WordTone, { pill: string; disc: string }> = {
  gold: { pill: 'bg-gold text-ink', disc: 'bg-gold-deep text-ink' },
  blue: { pill: 'bg-blue text-ivory', disc: 'bg-blue-deep text-ivory' },
  crimson: { pill: 'bg-crimson text-ivory', disc: 'bg-crimson-deep text-ivory' },
}

// The name, word by word, in the tall pills of the guide's contents page. One pill is open at a time;
// on phones they lie flat and open downwards.
export default function Name({ name }: Props) {
  const [open, setOpen] = useState(name.words[0].id)
  const { t } = useLocale()

  return (
    <section id="name" aria-labelledby="name-title" className="relative isolate overflow-hidden section-y">
      <PillPattern className="absolute top-0 left-0 -z-10 w-[300px] max-lg:hidden xl:w-[420px] ltr:right-0 ltr:left-auto ltr:-scale-x-100" />

      <div className="wrap">
        <SectionHeading id="name-title" heading={name} className="max-w-xl" />

        <ul className="mt-12 grid gap-3 lg:mt-16 lg:flex lg:h-[460px] lg:gap-5">
          {name.words.map((w) => {
            const on = w.id === open
            const tone = tones[w.tone]
            return (
              <li key={w.id} className={cn('min-w-0 transition-[flex-grow] duration-700 ease-soft lg:shrink-0 lg:basis-56', on ? 'lg:grow-[1]' : 'lg:grow-0')}>
                <button
                  type="button"
                  aria-expanded={on}
                  onClick={() => setOpen(w.id)}
                  onMouseEnter={() => setOpen(w.id)}
                  className={cn('relative flex size-full cursor-pointer flex-col overflow-hidden rounded-[44px] text-start lg:rounded-[112px]', tone.pill)}
                >
                  <span className="flex h-[88px] shrink-0 items-center ps-8 text-2xl font-bold lg:h-auto lg:w-full lg:px-9 lg:pt-16 lg:text-[32px] lg:leading-normal en:lg:text-xl">
                    {w.word}
                  </span>
                  <span
                    className={cn(
                      'grid transition-[grid-template-rows,opacity] duration-500 ease-soft lg:w-[min(32rem,40vw)]',
                      on ? 'grid-rows-[1fr] opacity-100 lg:delay-200' : 'invisible grid-rows-[0fr] opacity-0',
                    )}
                  >
                    <span className="overflow-hidden">
                      <span className="block px-8 pb-8 text-base lg:px-9 lg:pt-4 lg:text-lg/[1.8] xl:text-2xl/[1.8] lg:font-medium en:lg:leading-normal">
                        {w.text}
                      </span>
                    </span>
                  </span>
                  <Disc on={on} className={tone.disc} />
                </button>
              </li>
            )
          })}
        </ul>

        <p className="mt-12 flex flex-col gap-2 lg:mt-16 lg:flex-row lg:items-baseline lg:gap-8">
          <span className="font-semibold text-crimson">{t.promise}</span>
          <span className="text-xl leading-relaxed font-semibold text-balance text-blue sm:text-[28px]">{name.promise}</span>
        </p>
      </div>
    </section>
  )
}

// Darker disc at the end of the pill, with a plus that turns into a minus when it opens
function Disc({ on, className }: { on: boolean; className: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn('absolute end-0 top-0 grid size-[88px] place-items-center rounded-full lg:top-auto lg:bottom-0 lg:size-56', className)}
    >
      <span className="relative size-5 lg:size-8">
        <span className="absolute inset-x-0 top-1/2 h-[3px] -translate-y-1/2 rounded-full bg-current" />
        <span
          className={cn('absolute inset-x-0 top-1/2 h-[3px] -translate-y-1/2 rounded-full bg-current transition-[rotate] duration-500', !on && 'rotate-90')}
        />
      </span>
    </span>
  )
}
