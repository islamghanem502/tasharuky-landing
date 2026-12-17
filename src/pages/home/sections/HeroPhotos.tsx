import { useEffect, useId, useRef, useState } from 'react'
import type { Slide } from '@/types/content'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { useLocale } from '@/i18n/locale'
import { cn } from '@/lib/utils'

type Props = { slides: Slide[]; className?: string }

// Shapes share a 560 x 640 box. The photo is a circle at (280, 262), radius 212, in a white ring.
// The stand leaves the ring on its tangent, narrows to a waist and flares to the bottom edge,
// 20 past it so no seam shows.
const stand =
  'M20,660L20,640C84,640 140,600 140,548C140,496 136.7,447.8 96.5,390.5A224,224 0 1 1 463.5,390.5C423.3,447.8 420,496 420,548C420,600 476,640 540,640L540,660Z'

// Photos are 1600px, with an 800px copy and a 120px-tall thumbnail beside them
const small = (src: string) => src.replace(/\.webp$/, '-800.webp')
const thumb = (src: string) => src.replace(/\.webp$/, '-thumb.webp')

// Field photos in a round frame on a pale green stand, with a dotted orbit behind.
// The side photos switch slides; the middle button pauses, its ring shows the time left.
export default function HeroPhotos({ slides, className }: Props) {
  const reduced = useReducedMotion()
  const fade = useId()
  const { t } = useLocale()
  const ref = useRef<HTMLElement>(null)
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const [onScreen, setOnScreen] = useState(true)
  const [shown, setShown] = useState([0])
  const [loaded, setLoaded] = useState(false)
  const n = slides.length
  const at = (step: number) => (active + step + n) % n
  const auto = !reduced && !paused

  // hold the timer while the frame is off screen
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const watch = new IntersectionObserver(([e]) => setOnScreen(e.isIntersecting))
    watch.observe(el)
    return () => watch.disconnect()
  }, [])

  // fetch the side photos only after the page has loaded, so the first one comes fast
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
  // a photo is in the page once shown, or once the page has loaded if it is next to the current one
  const mounted = (i: number) => shown.includes(i) || (loaded && (i === at(1) || i === at(-1)))

  const sides = [
    { step: -1, label: t.prevPhoto },
    { step: 1, label: t.nextPhoto },
  ]

  return (
    <section ref={ref} aria-roledescription={t.gallery} aria-label={t.fromField} className={cn('group/photos @container relative aspect-[560/640]', className)}>
      {/* behind: a dotted orbit, a green crescent and the stand, which fades into the white below */}
      <svg aria-hidden="true" viewBox="0 0 560 640" className="absolute inset-0 size-full overflow-visible ltr:-scale-x-100">
        <circle cx="280" cy="262" r="258" fill="none" strokeWidth="1.5" strokeDasharray="1 9" strokeLinecap="round" className="stroke-forest/25" />
        <circle cx="258" cy="244" r="230" className="fill-green" />
        <defs>
          <linearGradient id={fade} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0.45" className="[stop-color:var(--color-green-pale)]" />
            <stop offset="1" className="[stop-color:var(--color-white)]" />
          </linearGradient>
        </defs>
        <path d={stand} fill={`url(#${fade})`} />
      </svg>

      {/* photos in the circle, crossfading */}
      <div className="absolute start-[12.14%] top-[7.81%] h-[66.25%] w-[75.71%] overflow-hidden rounded-full bg-forest-deep">
        {slides.map((s, i) =>
          mounted(i) ? (
            <img
              key={s.src}
              src={s.src}
              srcSet={`${small(s.src)} 800w, ${s.src} 1600w`}
              sizes="(min-width: 1280px) 364px, (min-width: 1024px) 303px, (min-width: 640px) 333px, min(76vw, 288px)"
              alt={i === active ? s.alt : ''}
              aria-hidden={i !== active}
              width={1600}
              height={1200}
              fetchPriority={i === 0 ? 'high' : 'low'}
              style={{ objectPosition: s.focus }}
              className={cn(
                'absolute inset-0 size-full object-cover transition-[opacity,scale] duration-[1.4s] ease-soft motion-reduce:transition-none',
                i === active ? 'scale-100 opacity-100' : 'scale-[1.06] opacity-0',
              )}
            />
          ) : null,
        )}
      </div>

      {/* controls on the stand: previous, pause, next */}
      <div className="absolute inset-x-0 top-[87.5%] flex -translate-y-1/2 items-center justify-center gap-[clamp(10px,3cqw,18px)] motion-safe:animate-rise">
        {sides.map(({ step, label }) => {
          const s = slides[at(step)]
          return (
            <button
              key={step}
              type="button"
              aria-label={label(s.caption)}
              onClick={() => show(at(step))}
              className={cn(
                'size-[clamp(40px,9.6cqw,54px)] overflow-hidden rounded-full ring-[3px] ring-white shadow-[0_8px_18px_-8px_rgb(20_42_31/0.6)] transition-transform duration-300 ease-soft hover:scale-110',
                step === 1 ? 'order-3' : 'order-1',
              )}
            >
              <img
                src={thumb(s.src)}
                alt=""
                width={160}
                height={120}
                fetchPriority="low"
                style={{ objectPosition: s.focus }}
                className="size-full object-cover"
              />
            </button>
          )
        })}

        {reduced ? (
          // no autoplay: the middle shows the count
          <span className="order-2 grid size-[clamp(50px,12cqw,66px)] place-items-center rounded-full bg-green-ink text-[13px] font-bold text-white tabular-nums">
            {active + 1}/{n}
          </span>
        ) : (
          <button
            type="button"
            aria-label={paused ? t.play : t.pause}
            onClick={() => setPaused(!paused)}
            className="order-2 relative grid size-[clamp(50px,12cqw,66px)] place-items-center rounded-full bg-green-ink text-white shadow-[0_10px_22px_-8px_color-mix(in_oklab,var(--color-green-ink)_90%,transparent)] transition-transform duration-300 ease-soft hover:scale-105"
          >
            {/* ring fills until the next photo; restarts with each photo */}
            <svg aria-hidden="true" viewBox="0 0 40 40" className="absolute inset-[3px] -rotate-90">
              <circle cx="20" cy="20" r="18" fill="none" strokeWidth="1.6" className="stroke-white/30" />
              {auto && (
                <circle
                  key={active}
                  cx="20"
                  cy="20"
                  r="18"
                  fill="none"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  pathLength={1}
                  strokeDasharray="1"
                  className={cn('animate-timer stroke-white group-hover/photos:pause group-focus-within/photos:pause', !onScreen && 'pause')}
                  onAnimationEnd={() => show(at(1))}
                />
              )}
            </svg>
            <svg aria-hidden="true" viewBox="0 0 12 12" className="relative size-3.5 fill-current">
              {paused ? <path d="M3.5 1.5v9l7-4.5z" /> : <path d="M2.5 1.5h2.5v9H2.5zM7 1.5h2.5v9H7z" />}
            </svg>
          </button>
        )}
      </div>

      {/* read the caption out only when the user is in control */}
      <p aria-live={auto ? 'off' : 'polite'} className="sr-only">
        {slides[active].caption}
      </p>
    </section>
  )
}
