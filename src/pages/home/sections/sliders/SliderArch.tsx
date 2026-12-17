import { CaretLeft, CaretRight } from '@phosphor-icons/react'
import type { Slide } from '@/types/content'
import { small, useSlider } from '@/hooks/useSlider'
import { useLocale } from '@/i18n/locale'
import { cn } from '@/lib/utils'

type Props = { slides: Slide[]; className?: string }

// Field photos in a tall arch: each new photo opens from the bottom and slowly pushes in.
// A white card on the arch's foot holds the count, caption, arrows and timer lines.
export default function SliderArch({ slides, className }: Props) {
  const { t, dir } = useLocale()
  const { ref, active, last, show, step, swipe, loaded, auto, held } = useSlider(slides.length)
  const n = slides.length
  const Prev = dir === 'rtl' ? CaretRight : CaretLeft
  const Next = dir === 'rtl' ? CaretLeft : CaretRight

  return (
    <section ref={ref} aria-roledescription={t.gallery} aria-label={t.fromField} className={cn('group/slider relative pb-16', className)}>
      <div
        {...swipe}
        className="relative aspect-[4/5] touch-pan-y overflow-hidden [border-radius:50%_50%_2rem_2rem/40%_40%_2rem_2rem] bg-forest-deep select-none"
      >
        {slides.map((s, i) => {
          const on = i === active
          return (
            <div
              key={s.src}
              aria-hidden={!on}
              className={cn(
                'absolute inset-0 overflow-hidden',
                on ? 'z-20' : i === last ? 'z-10' : 'z-0 opacity-0',
                on && last !== null && 'motion-safe:animate-reveal',
              )}
            >
              {(i === 0 || loaded) && (
                <img
                  src={s.src}
                  srcSet={`${small(s.src)} 800w, ${s.src} 1600w`}
                  sizes="(min-width: 1024px) 440px, 80vw"
                  alt={on ? s.alt : ''}
                  width={1600}
                  height={1200}
                  fetchPriority={i === 0 ? 'high' : 'low'}
                  draggable={false}
                  style={{ objectPosition: s.focus }}
                  className={cn('size-full object-cover', on && auto && 'animate-zoom')}
                />
              )}
            </div>
          )
        })}
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 z-30 h-1/3 bg-linear-to-t from-forest-deep/50 to-transparent" />
      </div>

      {/* card on the arch's foot */}
      <div className="absolute -start-4 bottom-0 z-40 w-[min(20rem,88%)] rounded-3xl bg-white p-4 shadow-lift sm:-start-10 sm:p-5">
        <div className="flex items-center justify-between gap-3">
          <p className="font-bold text-forest tabular-nums">
            <span className="text-2xl">{String(active + 1).padStart(2, '0')}</span>
            <span className="text-sm text-muted"> / {String(n).padStart(2, '0')}</span>
          </p>
          <div className="flex gap-2">
            {[
              { s: -1, label: t.prevPhoto(slides[(active - 1 + n) % n].caption), Icon: Prev },
              { s: 1, label: t.nextPhoto(slides[(active + 1) % n].caption), Icon: Next },
            ].map(({ s, label, Icon }) => (
              <button
                key={s}
                type="button"
                aria-label={label}
                onClick={() => step(s)}
                className="grid size-9 place-items-center rounded-full text-forest ring-1 ring-line transition-colors duration-300 hover:bg-forest hover:text-white hover:ring-forest"
              >
                <Icon weight="bold" className="size-4" />
              </button>
            ))}
          </div>
        </div>
        <p key={active} className="mt-2 min-h-[2.8em] text-sm leading-snug font-semibold text-ink motion-safe:animate-drop sm:text-[15px]">
          {slides[active].caption}
        </p>
        <div className="mt-3 flex gap-1.5">
          {slides.map((s, i) => (
            <button
              key={s.src}
              type="button"
              aria-label={s.caption}
              aria-current={i === active}
              onClick={() => show(i)}
              className={cn(
                'relative h-1.5 overflow-hidden rounded-full bg-line transition-[flex-grow] duration-500 ease-soft',
                i === active ? 'grow-[4]' : 'grow',
              )}
            >
              {i === active && (
                <span
                  key={active}
                  onAnimationEnd={() => step(1)}
                  className={cn(
                    'absolute inset-0 origin-right rounded-full bg-green ltr:origin-left',
                    auto && 'animate-fill group-hover/slider:pause group-focus-within/slider:pause',
                    held && 'pause',
                  )}
                />
              )}
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
