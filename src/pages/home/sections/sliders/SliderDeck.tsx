import { CaretLeft, CaretRight } from '@phosphor-icons/react'
import type { Slide } from '@/types/content'
import { small, useSlider } from '@/hooks/useSlider'
import { useLocale } from '@/i18n/locale'
import { cn } from '@/lib/utils'

type Props = { slides: Slide[]; className?: string }

// Field photos as a stack of cards: the front one slides off and goes to the back.
// Story bars on top time each photo; hover or focus holds them.
export default function SliderDeck({ slides, className }: Props) {
  const { t, dir } = useLocale()
  const { ref, active, step, swipe, loaded, auto, held } = useSlider(slides.length)
  const n = slides.length
  const out = dir === 'rtl' ? -1 : 1 // cards behind peek out this way

  // place in the stack: 0 is the front, the last place is the card that just left
  const look = (d: number) =>
    d === n - 1
      ? { transform: `translateX(${-out * 35}%) rotate(${-out * 10}deg)`, opacity: 0, zIndex: n + 1 }
      : {
          transform: `translateX(${out * 8 * Math.min(d, 2)}%) rotate(${out * 4 * Math.min(d, 2)}deg) scale(${1 - 0.07 * Math.min(d, 2)})`,
          opacity: d > 2 ? 0 : 1,
          zIndex: n - d,
        }

  return (
    <section ref={ref} aria-roledescription={t.gallery} aria-label={t.fromField} className={cn('group/slider relative', className)}>
      <div {...swipe} className="relative aspect-[4/5] touch-pan-y select-none">
        {slides.map((s, i) => {
          const d = (i - active + n) % n
          return (
            <div
              key={s.src}
              aria-hidden={d !== 0}
              style={look(d)}
              className="absolute inset-0 overflow-hidden rounded-[2rem] bg-forest-deep shadow-[0_30px_60px_-28px_rgb(0_0_0/0.7)] ring-1 ring-white/15 transition-[transform,opacity] duration-[900ms] ease-soft motion-reduce:transition-none"
            >
              {(i === 0 || loaded) && (
                <img
                  src={s.src}
                  srcSet={`${small(s.src)} 800w, ${s.src} 1600w`}
                  sizes="(min-width: 1024px) 440px, 80vw"
                  alt={d === 0 ? s.alt : ''}
                  width={1600}
                  height={1200}
                  fetchPriority={i === 0 ? 'high' : 'low'}
                  draggable={false}
                  style={{ objectPosition: s.focus }}
                  className="size-full object-cover"
                />
              )}
              {/* shade: dims the cards behind, darkens the front's foot for the caption */}
              <div
                className={cn(
                  'absolute inset-0 transition-colors duration-700',
                  d === 0 ? 'bg-[linear-gradient(to_bottom,rgb(20_42_31/0.45),transparent_22%,transparent_50%,rgb(20_42_31/0.85))]' : 'bg-forest/45',
                )}
              />
            </div>
          )
        })}

        {/* on the front card: story bars, caption and arrows */}
        <div className="pointer-events-none absolute inset-0 z-20 flex flex-col justify-between p-4 sm:p-5">
          <div className="flex gap-1.5">
            {slides.map((s, i) => (
              <span key={s.src} className="h-[3px] flex-1 overflow-hidden rounded-full bg-white/30">
                <span
                  key={i === active ? active : undefined}
                  onAnimationEnd={() => step(1)}
                  className={cn(
                    'block size-full origin-right bg-white ltr:origin-left',
                    i < active || (i === active && !auto)
                      ? ''
                      : i === active
                        ? 'animate-fill group-hover/slider:pause group-focus-within/slider:pause'
                        : 'scale-x-0',
                    i === active && held && 'pause',
                  )}
                />
              </span>
            ))}
          </div>

          <div className="flex items-end justify-between gap-4">
            <p key={active} className="text-[15px] leading-snug font-semibold text-white motion-safe:animate-drop sm:text-base">
              <span className="mb-1 block text-xs font-medium text-white/65 tabular-nums">
                {String(active + 1).padStart(2, '0')} / {String(n).padStart(2, '0')}
              </span>
              {slides[active].caption}
            </p>
            <div className="pointer-events-auto flex shrink-0 gap-2">
              {[
                { s: -1, label: t.prevPhoto(slides[(active - 1 + n) % n].caption), Icon: dir === 'rtl' ? CaretRight : CaretLeft },
                { s: 1, label: t.nextPhoto(slides[(active + 1) % n].caption), Icon: dir === 'rtl' ? CaretLeft : CaretRight },
              ].map(({ s, label, Icon }) => (
                <button
                  key={s}
                  type="button"
                  aria-label={label}
                  onClick={() => step(s)}
                  className="grid size-10 place-items-center rounded-full bg-white/15 text-white ring-1 ring-white/30 backdrop-blur-md transition-colors duration-300 hover:bg-white hover:text-forest"
                >
                  <Icon weight="bold" className="size-4" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
