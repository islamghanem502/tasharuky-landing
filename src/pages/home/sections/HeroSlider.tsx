import { useEffect, useRef, useState, type PointerEvent } from 'react'
import type { Slide } from '@/types/content'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { useLocale } from '@/i18n/locale'
import { cn } from '@/lib/utils'

type Props = { slides: Slide[]; className?: string }

// Photos are 1600px, with an 800px copy beside them
const small = (src: string) => src.replace(/\.webp$/, '-800.webp')

// Field photos in a rounded frame: they crossfade every 6s with a slow zoom.
// A line per photo fills with the time left. Picking a line or swiping stops the play;
// it also holds on hover, on focus and off screen.
export default function HeroSlider({ slides, className }: Props) {
  const reduced = useReducedMotion()
  const { t, dir } = useLocale()
  const ref = useRef<HTMLElement>(null)
  const from = useRef<number | null>(null) // swipe start
  const [active, setActive] = useState(0)
  const [stopped, setStopped] = useState(false)
  const [onScreen, setOnScreen] = useState(true)
  const [shown, setShown] = useState([0])
  const [loaded, setLoaded] = useState(false)
  const n = slides.length
  const at = (step: number) => (active + step + n) % n
  const auto = !reduced && !stopped

  // hold the play while the frame is off screen
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const watch = new IntersectionObserver(([e]) => setOnScreen(e.isIntersecting))
    watch.observe(el)
    return () => watch.disconnect()
  }, [])

  // fetch the other photos only after the page has loaded, so the first one comes fast
  useEffect(() => {
    const done = () => setLoaded(true)
    if (document.readyState === 'complete') done()
    else window.addEventListener('load', done, { once: true })
    return () => window.removeEventListener('load', done)
  }, [])

  const show = (i: number) => {
    setActive(i)
    setShown((list) => (list.includes(i) ? list : [...list, i]))
  }
  const pick = (i: number) => {
    setStopped(true)
    show(i)
  }
  // a photo is in the page once shown, or once the page has loaded if it is next
  const mounted = (i: number) => shown.includes(i) || (loaded && i === at(1))

  // a sideways swipe of 40px moves one photo, in reading order
  const down = (e: PointerEvent) => {
    if (e.pointerType !== 'mouse') from.current = e.clientX
  }
  const up = (e: PointerEvent) => {
    if (from.current === null) return
    const dx = e.clientX - from.current
    from.current = null
    if (Math.abs(dx) < 40) return
    pick(at((dir === 'rtl' ? dx > 0 : dx < 0) ? 1 : -1))
  }

  return (
    <section ref={ref} aria-roledescription={t.gallery} aria-label={t.fromField} className={cn('group/photos', className)}>
      <div
        onPointerDown={down}
        onPointerUp={up}
        onPointerCancel={() => (from.current = null)}
        className="relative aspect-[4/3] touch-pan-y overflow-hidden rounded-[24px] bg-forest-deep shadow-[0_40px_80px_-40px_rgb(0_0_0/0.85)] ring-1 ring-white/10 sm:aspect-[5/4] sm:rounded-[28px] lg:aspect-[4/5]"
      >
        {slides.map((s, i) =>
          mounted(i) ? (
            <img
              key={s.src}
              src={s.src}
              srcSet={`${small(s.src)} 800w, ${s.src} 1600w`}
              sizes="(min-width: 1280px) 460px, (min-width: 1024px) 420px, calc(100vw - 40px)"
              alt={i === active ? s.alt : ''}
              aria-hidden={i !== active}
              width={1600}
              height={1200}
              draggable={false}
              fetchPriority={i === 0 ? 'high' : 'low'}
              style={{ objectPosition: s.focus }}
              className={cn(
                'absolute inset-0 size-full object-cover [transition:opacity_1.2s_var(--ease-soft),scale_7s_linear] select-none',
                i === active ? 'scale-100 opacity-100' : 'scale-110 opacity-0 motion-reduce:scale-100',
              )}
            />
          ) : null,
        )}

        {/* caption and one line per photo, over a shade */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-forest-deep/90 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 px-5 pb-3 sm:px-6 sm:pb-4">
          <div className="flex items-end justify-between gap-4 text-white">
            {/* read out only when the user is in control */}
            <p aria-live={auto ? 'off' : 'polite'} className="text-[14px] leading-snug font-semibold sm:text-[15px]">
              {slides[active].caption}
            </p>
            <span aria-hidden="true" dir="ltr" className="shrink-0 text-[13px] font-semibold text-white/70 tabular-nums">
              {String(active + 1).padStart(2, '0')} / {String(n).padStart(2, '0')}
            </span>
          </div>

          <div className="mt-2 flex gap-2">
            {slides.map((s, i) => (
              <button
                key={s.src}
                type="button"
                aria-label={t.photo(i + 1, n, s.caption)}
                aria-current={i === active}
                onClick={() => pick(i)}
                className="group/line flex h-7 flex-1 items-center"
              >
                <span className="h-1 w-full overflow-hidden rounded-full bg-white/30 transition-colors group-hover/line:bg-white/50">
                  {i === active && (
                    <span
                      key={active}
                      className={cn(
                        'block h-full origin-right rounded-full bg-white ltr:origin-left',
                        auto && 'animate-fill group-hover/photos:pause group-focus-within/photos:pause',
                        auto && !onScreen && 'pause',
                      )}
                      onAnimationEnd={() => show(at(1))}
                    />
                  )}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
