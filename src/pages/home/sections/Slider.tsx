import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { Drop } from '@phosphor-icons/react'
import type { Slide } from '@/types/content'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { useLocale } from '@/i18n/locale'
import { cn } from '@/lib/utils'

type Props = { slides: Slide[]; className?: string }

const HOLD = 5500 // ms per photo

// One rounded photo with a thin gold frame set off behind it. Photos crossfade and slowly settle from a
// small zoom. Below, on the dark hero: the caption, and a segment per photo; the current one fills
// while it waits (full while held).
export default function Slider({ slides, className }: Props) {
  const reduced = useReducedMotion()
  const { t } = useLocale()
  const ref = useRef<HTMLElement>(null)
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const [onScreen, setOnScreen] = useState(true)
  const n = slides.length
  const running = !reduced && !paused && onScreen

  // hold while off screen, under the pointer or while a dot has focus
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const watch = new IntersectionObserver(([e]) => setOnScreen(e.isIntersecting))
    watch.observe(el)
    const hold = () => setPaused(true)
    const go = () => setPaused(false)
    const events = [
      ['mouseenter', hold],
      ['mouseleave', go],
      ['focusin', hold],
      ['focusout', go],
    ] as const
    events.forEach(([name, fn]) => el.addEventListener(name, fn))
    return () => {
      watch.disconnect()
      events.forEach(([name, fn]) => el.removeEventListener(name, fn))
    }
  }, [])

  useEffect(() => {
    if (!running) return
    const id = setTimeout(() => setActive((active + 1) % n), HOLD)
    return () => clearTimeout(id)
  }, [active, running, n])

  return (
    <section ref={ref} aria-roledescription="carousel" aria-label={t.fromField} className={cn('relative w-full', className)}>
      <div className="relative aspect-[5/4]">
        {/* a thin gold frame set off behind the photo, toward the page edge */}
        <span
          aria-hidden="true"
          className="absolute inset-0 translate-y-3.5 rounded-[32px] border-[1.5px] border-gold sm:translate-y-[18px] sm:rounded-[40px] ltr:translate-x-3.5 sm:ltr:translate-x-[18px] rtl:-translate-x-3.5 sm:rtl:-translate-x-[18px]"
        />

        {/* the photo */}
        <div className="absolute inset-0 overflow-hidden rounded-[32px] bg-forest shadow-lift motion-safe:animate-pop sm:rounded-[40px]">
          {slides.map((s, i) => (
            <img
              key={s.src}
              src={s.src.replace(/\.webp$/, '-800.webp')}
              srcSet={`${s.src.replace(/\.webp$/, '-800.webp')} 800w, ${s.src} 1600w`}
              sizes="(min-width: 1024px) 465px, 90vw"
              alt={i === active ? s.alt : ''}
              aria-hidden={i !== active}
              width={800}
              height={600}
              loading="eager"
              fetchPriority={i === 0 ? 'high' : 'low'}
              style={{ objectPosition: s.focus }}
              className={cn(
                'absolute inset-0 size-full object-cover motion-safe:transition-[opacity,scale] motion-safe:ease-out',
                i === active ? 'scale-100 opacity-100 duration-[1.2s,7s]' : 'scale-[1.06] opacity-0 duration-[1.2s,0s] motion-safe:delay-[0s,1.2s]',
              )}
            />
          ))}
        </div>
      </div>

      {/* caption, and a thin segment per photo: past ones full, the current one filling, like stories */}
      <div className="mt-8 flex flex-col items-start gap-2 sm:mt-10 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
        <p aria-live="polite" className="flex min-w-0 items-center gap-2 text-[13px] font-semibold text-white/90 sm:text-sm">
          <Drop aria-hidden="true" weight="fill" className="size-4 shrink-0 text-gold" />
          <span className="sm:truncate">{slides[active].caption}</span>
        </p>
        <div className="flex shrink-0 items-center gap-1.5">
          {slides.map((s, i) => (
            <button
              key={s.src}
              type="button"
              aria-label={t.showPhoto(s.caption)}
              aria-current={i === active ? 'true' : undefined}
              onClick={() => setActive(i)}
              className="group/seg grid h-7 place-items-center"
            >
              <span
                aria-hidden="true"
                className="relative block h-[3px] w-7 overflow-hidden rounded-full bg-white/20 transition-colors group-hover/seg:bg-white/35 sm:w-9"
              >
                {i < active && <span className="absolute inset-0 rounded-full bg-white/70" />}
                {i === active && (
                  <span
                    key={active}
                    className={cn('absolute inset-0 origin-left rounded-full bg-gold rtl:origin-right', running && 'animate-[fill_var(--hold)_linear_both]')}
                    style={{ '--hold': `${HOLD}ms` } as CSSProperties}
                  />
                )}
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
