import { useEffect, useRef, useState } from 'react'
import type { Slide } from '@/types/content'
import { frameMask, frameOver, framePedestal, frameRim } from '@/components/brand/paint'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { useLocale } from '@/i18n/locale'
import { cn } from '@/lib/utils'

type Props = { slides: Slide[]; className?: string }

// Cut-out as a CSS mask over the whole frame box
const cutout = `url("data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 640" preserveAspectRatio="none"><path d="${frameMask}"/></svg>`,
)}")`
const masked = {
  maskImage: cutout,
  WebkitMaskImage: cutout,
  maskSize: '100% 100%',
  WebkitMaskSize: '100% 100%',
  maskRepeat: 'no-repeat',
  WebkitMaskRepeat: 'no-repeat',
}

// Photos are 1600px, with an 800px copy and a 120px-tall thumbnail beside them
const small = (src: string) => src.replace(/\.webp$/, '-800.webp')
const thumb = (src: string) => src.replace(/\.webp$/, '-thumb.webp')

// Field photos in a paint frame on a paper stand.
// The side photos switch slides; the middle button pauses, its ring shows the time left.
export default function HeroPhotos({ slides, className }: Props) {
  const reduced = useReducedMotion()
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
      {/* paper: the stand and the blotchy rim */}
      <svg aria-hidden="true" viewBox="0 0 560 640" className="absolute inset-0 size-full overflow-visible fill-white">
        <path d={framePedestal} />
        <path d={frameRim} />
      </svg>

      {/* photos inside the cut-out, crossfading */}
      <div className="absolute inset-0" style={masked}>
        <div className="absolute start-[8%] top-[4%] h-[74%] w-[84%] bg-forest-deep">
          {slides.map((s, i) =>
            mounted(i) ? (
              <img
                key={s.src}
                src={s.src}
                srcSet={`${small(s.src)} 800w, ${s.src} 1600w`}
                sizes="(min-width: 1024px) 460px, min(78vw, 340px)"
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
      </div>

      {/* paper over the photo edge */}
      <svg aria-hidden="true" viewBox="0 0 560 640" className="pointer-events-none absolute inset-0 size-full fill-white">
        <path d={frameOver} />
      </svg>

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
                'size-[clamp(40px,9.6cqw,54px)] overflow-hidden rounded-full ring-[3px] ring-white shadow-[0_6px_16px_-6px_rgb(1_34_25/0.55)] transition-transform duration-300 ease-soft hover:scale-110',
                step === 1 ? 'order-3' : 'order-1',
              )}
            >
              <img
                src={thumb(s.src)}
                alt=""
                width={213}
                height={160}
                fetchPriority="low"
                style={{ objectPosition: s.focus }}
                className="size-full object-cover"
              />
            </button>
          )
        })}

        {reduced ? (
          // no autoplay: the middle shows the count
          <span className="order-2 grid size-[clamp(50px,12cqw,66px)] place-items-center rounded-full bg-orange text-[13px] font-bold text-forest-deep tabular-nums">
            {active + 1}/{n}
          </span>
        ) : (
          <button
            type="button"
            aria-label={paused ? t.play : t.pause}
            onClick={() => setPaused(!paused)}
            className="order-2 relative grid size-[clamp(50px,12cqw,66px)] place-items-center rounded-full bg-orange text-white shadow-[0_10px_22px_-8px_color-mix(in_oklab,var(--color-orange)_90%,transparent)] transition-transform duration-300 ease-soft hover:scale-105"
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
