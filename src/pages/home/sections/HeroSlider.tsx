import { useEffect, useRef, useState, type PointerEvent, type ReactNode } from 'react'
import type { Slide } from '@/types/content'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { useLocale } from '@/i18n/locale'
import { cn } from '@/lib/utils'

type Props = { slides: Slide[]; children: ReactNode }

// Photos are 1600px, with an 800px copy beside them
const small = (src: string) => src.replace(/\.webp$/, '-800.webp')

// Field photos fill the hero in full color and crossfade every 6s with a slow zoom; the words
// (children) sit over a shade. A line per photo fills with the time left. Picking a line or
// swiping stops the play; it also holds on hover, on focus and off screen.
export default function HeroSlider({ slides, children }: Props) {
  const reduced = useReducedMotion()
  const { t, dir } = useLocale()
  const ref = useRef<HTMLDivElement>(null)
  const from = useRef<number | null>(null) // swipe start
  const [active, setActive] = useState(0)
  const [stopped, setStopped] = useState(false)
  const [onScreen, setOnScreen] = useState(true)
  const [shown, setShown] = useState([0])
  const [loaded, setLoaded] = useState(false)
  const n = slides.length
  const at = (step: number) => (active + step + n) % n
  const auto = !reduced && !stopped

  // hold the play while the hero is off screen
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
    <div ref={ref} onPointerDown={down} onPointerUp={up} onPointerCancel={() => (from.current = null)} className="group/photos relative isolate touch-pan-y">
      <section aria-roledescription={t.gallery} aria-label={t.fromField}>
        <div className="absolute inset-0 -z-20 overflow-hidden bg-forest-deep">
          {slides.map((s, i) =>
            mounted(i) ? (
              <img
                key={s.src}
                src={s.src}
                srcSet={`${small(s.src)} 800w, ${s.src} 1600w`}
                sizes="100vw"
                alt={i === active ? s.alt : ''}
                aria-hidden={i !== active}
                width={1600}
                height={1200}
                draggable={false}
                fetchPriority={i === 0 ? 'high' : 'low'}
                style={{ objectPosition: s.focus }}
                className={cn(
                  'absolute inset-0 size-full object-cover [transition:opacity_1.4s_var(--ease-soft),scale_8s_linear] select-none',
                  i === active ? 'scale-100 opacity-100' : 'scale-[1.08] opacity-0 motion-reduce:scale-100',
                )}
              />
            ) : null,
          )}
        </div>

        {/* shades: the top for the header; the bottom on phones and the start side from laptops for the words */}
        <div aria-hidden="true" className="absolute inset-x-0 top-0 -z-10 h-40 bg-linear-to-b from-forest-deep/75 to-transparent" />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-linear-to-t from-forest-deep from-35% via-forest-deep/70 via-60% to-forest-deep/10 lg:from-forest-deep/95 lg:from-0% lg:via-forest-deep/55 lg:via-45% lg:to-transparent rtl:lg:bg-linear-to-l ltr:lg:bg-linear-to-r"
        />
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 h-1/3 bg-linear-to-t from-forest-deep/70 to-transparent max-lg:hidden" />

        {/* caption and one line per photo, above where the figures panel overlaps */}
        <div className="absolute inset-x-0 bottom-[calc(var(--overlap)+1.25rem)] z-20">
          <div className="wrap">
            <div className="lg:ms-auto lg:w-[min(400px,36%)]">
              <div className="flex items-end justify-between gap-4 text-white">
                {/* read out only when the user is in control */}
                <p aria-live={auto ? 'off' : 'polite'} className="text-[14px] leading-snug font-semibold sm:text-[15px]">
                  {slides[active].caption}
                </p>
                <span aria-hidden="true" dir="ltr" className="shrink-0 text-[13px] font-semibold text-white/70 tabular-nums">
                  {String(active + 1).padStart(2, '0')} / {String(n).padStart(2, '0')}
                </span>
              </div>

              <div className="mt-1 flex gap-2">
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
        </div>
      </section>

      {children}
    </div>
  )
}
