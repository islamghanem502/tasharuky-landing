import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { Drop } from '@phosphor-icons/react'
import type { Slide } from '@/types/content'
import { HangingDrops } from '@/components/brand/Illustrations'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { useLocale } from '@/i18n/locale'
import { cn } from '@/lib/utils'

type Props = { slides: Slide[]; className?: string }

const HOLD = 5200 // ms per photo

// 800px copies fit the capsules
const small = (src: string) => src.replace(/\.webp$/, '-800.webp')

// Three capsules, tilted, on a deep green panel. The middle one holds the current photo,
// the side ones the next two. On each change the new photos open from the bottom of their capsules,
// one capsule after another, and slowly settle from a small zoom.
const capsules = [
  { step: 1, delay: 160, className: 'w-[25%] translate-y-[12%]' },
  { step: 0, delay: 0, className: 'w-[31%] -translate-y-[3%]' },
  { step: 2, delay: 320, className: 'w-[25%] translate-y-[16%]' },
]

export default function Capsules({ slides, className }: Props) {
  const reduced = useReducedMotion()
  const { t } = useLocale()
  const ref = useRef<HTMLElement>(null)
  const [active, setActive] = useState(0)
  const [prev, setPrev] = useState(-1)
  const [paused, setPaused] = useState(false)
  const [onScreen, setOnScreen] = useState(true)
  const n = slides.length

  const show = (i: number) => {
    if (i === active) return
    setPrev(active)
    setActive(i)
  }

  // hold the timer while off screen, under the pointer or while a dot has focus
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
    if (reduced || paused || !onScreen) return
    const id = setTimeout(() => {
      setPrev(active)
      setActive((active + 1) % n)
    }, HOLD)
    return () => clearTimeout(id)
  }, [active, paused, onScreen, reduced, n])

  return (
    <section ref={ref} aria-roledescription="carousel" aria-label={t.fromField} className={cn('relative aspect-square w-full', className)}>
      {/* deep green panel, drops hanging behind the photos */}
      <div aria-hidden="true" className="absolute inset-x-[3%] top-[17%] bottom-0 overflow-hidden rounded-[36px] panel-deep shadow-lift sm:rounded-[44px]">
        <span className="absolute inset-0 bg-drops-light opacity-70" />
        <HangingDrops className="absolute end-[6%] top-0 w-[34%] text-white/[.08]" />
      </div>
      {/* a gold blob behind the capsules, and a small gold capsule */}
      <span aria-hidden="true" className="absolute start-[2%] top-[8%] size-[26%] rounded-[42%_58%_63%_37%/45%_38%_62%_55%] bg-gold motion-safe:animate-pop" />
      <span aria-hidden="true" className="absolute end-[8%] bottom-[20%] z-10 h-[11%] w-[4.5%] rounded-full bg-gold rtl:-rotate-[14deg] ltr:rotate-[14deg]" />

      {/* the capsules */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 bottom-[12%] flex items-center justify-center gap-[3.5%] rtl:-rotate-[14deg] ltr:rotate-[14deg]"
      >
        {capsules.map(({ step, delay, className }) => (
          <div
            key={step}
            className={cn(
              'relative aspect-[1/2.35] overflow-hidden rounded-full border-[5px] border-white bg-forest shadow-[0_24px_40px_-16px_rgb(0_0_0/0.55)] motion-safe:animate-rise',
              className,
            )}
            style={{ animationDelay: `${0.15 + delay / 1000}s` }}
          >
            {slides.map((slide, i) => {
              const current = i === (active + step) % n
              const before = prev >= 0 && i === (prev + step) % n
              const style: CSSProperties = current
                ? {
                    zIndex: 2,
                    clipPath: 'inset(0)',
                    scale: '1',
                    transition: `clip-path 1.1s cubic-bezier(0.65, 0, 0.35, 1) ${delay}ms, scale 6s linear ${delay}ms`,
                  }
                : { zIndex: before ? 1 : 0, clipPath: before ? 'inset(0)' : 'inset(100% 0 0 0)', scale: '1.12', transition: 'none' }
              return (
                <img
                  key={slide.src}
                  src={small(slide.src)}
                  alt=""
                  loading={i < 3 ? 'eager' : 'lazy'}
                  decoding="async"
                  style={{ ...style, objectPosition: slide.focus }}
                  className="absolute inset-0 size-full object-cover"
                />
              )
            })}
          </div>
        ))}
      </div>

      {/* caption of the middle photo, and a dot for each */}
      <div className="absolute inset-x-[3%] bottom-0 z-10 flex items-center justify-between gap-3 px-4 pb-4 sm:px-6 sm:pb-5">
        <p
          aria-live="polite"
          className="flex min-w-0 items-center gap-2 rounded-full bg-white/12 py-1.5 ps-2 pe-3.5 text-[13px] font-semibold text-white backdrop-blur-sm sm:text-sm"
        >
          <Drop aria-hidden="true" weight="fill" className="size-4 shrink-0 text-gold" />
          <span className="truncate">{slides[active].caption}</span>
          <span className="sr-only">: {slides[active].alt}</span>
        </p>
        <div className="flex shrink-0 gap-1.5">
          {slides.map((slide, i) => (
            <button
              key={slide.src}
              type="button"
              aria-label={t.showPhoto(slide.caption)}
              aria-current={i === active ? 'true' : undefined}
              onClick={() => show(i)}
              className="grid h-6 place-items-center"
            >
              <span
                aria-hidden="true"
                className={cn('block h-1.5 rounded-full transition-all duration-300', i === active ? 'w-5 bg-white' : 'w-1.5 bg-white/40')}
              />
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
