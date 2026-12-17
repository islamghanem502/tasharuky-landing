import type { Slide } from '@/types/content'
import { small, useSlider } from '@/hooks/useSlider'
import { useLocale } from '@/i18n/locale'
import { cn } from '@/lib/utils'

type Props = { slides: Slide[]; className?: string }

// Field photos as tall panels side by side: the shown one opens wide, the rest stay narrow.
// A line under the open panel times it; hover or focus holds it.
export default function SliderPanels({ slides, className }: Props) {
  const { t } = useLocale()
  const { ref, active, show, step, swipe, loaded, auto, held } = useSlider(slides.length)

  return (
    <section ref={ref} aria-roledescription={t.gallery} aria-label={t.fromField} className={cn('group/slider relative', className)}>
      <div {...swipe} className="flex h-[clamp(360px,100vw,460px)] touch-pan-y gap-2 select-none sm:gap-3 lg:h-[clamp(460px,52vh,560px)]">
        {slides.map((s, i) => {
          const on = i === active
          return (
            <button
              key={s.src}
              type="button"
              aria-label={s.caption}
              aria-current={on}
              onClick={() => show(i)}
              className={cn(
                'group/panel relative min-w-0 basis-0 overflow-hidden rounded-[1.75rem] bg-forest-deep text-start transition-[flex-grow] duration-[900ms] ease-soft motion-reduce:transition-none',
                on ? 'grow-[7]' : 'grow',
              )}
            >
              {(i === 0 || loaded) && (
                <img
                  src={s.src}
                  srcSet={`${small(s.src)} 800w, ${s.src} 1600w`}
                  sizes="(min-width: 1024px) 400px, 80vw"
                  alt={on ? s.alt : ''}
                  width={1600}
                  height={1200}
                  fetchPriority={i === 0 ? 'high' : 'low'}
                  draggable={false}
                  style={{ objectPosition: s.focus }}
                  className={cn('absolute inset-0 size-full object-cover transition-transform duration-[1.2s] ease-soft', on ? 'scale-100' : 'scale-125')}
                />
              )}
              <span
                className={cn(
                  'absolute inset-0 transition-colors duration-700',
                  on ? 'bg-linear-to-t from-forest-deep/85 via-transparent via-50% to-transparent' : 'bg-forest/55 group-hover/panel:bg-forest/35',
                )}
              />

              {/* closed: its number */}
              <span
                className={cn(
                  'absolute inset-x-0 bottom-5 text-center text-sm font-bold text-white tabular-nums transition-opacity duration-300',
                  on ? 'opacity-0' : 'opacity-100 delay-300',
                )}
              >
                {String(i + 1).padStart(2, '0')}
              </span>

              {/* open: caption and timer line */}
              <span
                className={cn(
                  'absolute inset-x-5 bottom-5 w-[min(100%,22rem)] transition-[opacity,translate] duration-500',
                  on ? 'translate-y-0 opacity-100 delay-500' : 'translate-y-2 opacity-0',
                )}
              >
                <span className="block text-xs font-medium text-white/65 tabular-nums">
                  {String(i + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
                </span>
                <span className="mt-1 block text-[15px] leading-snug font-semibold text-white sm:text-base">{s.caption}</span>
                <span className="mt-4 block h-[3px] overflow-hidden rounded-full bg-white/25">
                  {on && (
                    <span
                      key={active}
                      onAnimationEnd={() => step(1)}
                      className={cn(
                        'block size-full origin-right bg-green-light ltr:origin-left',
                        auto && 'animate-fill group-hover/slider:pause group-focus-within/slider:pause',
                        held && 'pause',
                      )}
                    />
                  )}
                </span>
              </span>
            </button>
          )
        })}
      </div>
    </section>
  )
}
