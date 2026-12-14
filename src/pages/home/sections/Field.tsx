import { useEffect, useId, useState, type CSSProperties, type RefObject } from 'react'
import type { Field as FieldContent, Social } from '@/types/content'
import SocialLogo from '@/components/brand/SocialLogo'
import Underline from '@/components/brand/Underline'
import { useInView } from '@/hooks/useInView'
import { cn } from '@/lib/utils'

type Props = { field: FieldContent; socials: Social[] }

const tones = ['bg-mint', 'bg-mustard', 'bg-coral', 'bg-green-light']

// From the field: the path of a donation, on the dark green.
// Photo stops in colored arches, joined by a dotted trail that draws in when seen.
export default function Field({ field, socials }: Props) {
  const { ref, seen } = useInView<HTMLOListElement>(0.25)
  const trail = useTrail(ref)
  const mask = `trail${useId().replace(/[^\w-]/g, '')}`

  return (
    <section id="field" aria-labelledby="field-title" className="section-y bg-forest text-white [&_:focus-visible]:outline-orange">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
          <div>
            <p className="flex items-center gap-2 text-[13px] font-bold text-green-light sm:text-sm">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-orange" />
              {field.tag}
            </p>
            <h2 id="field-title" className="mt-2 text-[clamp(1.7rem,3.2vw,2.6rem)] leading-tight font-bold">
              {field.title} <Underline className="fill-orange">{field.accent}</Underline>
            </h2>
            <p className="mt-4 max-w-[34em] text-[15px] text-white/70 sm:text-base">{field.text}</p>
          </div>
          <div className="flex items-center gap-3.5">
            <p className="text-[14px] font-bold sm:text-[15px]">{field.follow.label}</p>
            <ul className="flex gap-2">
              {field.follow.on.map((id) => {
                const social = socials.find((s) => s.id === id)
                return (
                  social && (
                    <li key={id}>
                      <a
                        href={social.href}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={social.label}
                        title={social.label}
                        className="grid size-10 place-items-center rounded-full bg-white transition-[translate] duration-300 ease-soft hover:-translate-y-0.5 sm:size-11"
                      >
                        <SocialLogo id={id} className="size-[22px] sm:size-6" />
                      </a>
                    </li>
                  )
                )
              })}
            </ul>
          </div>
        </div>

        <ol ref={ref} className="relative mt-8 grid gap-5 md:mt-12 md:grid-cols-4 md:gap-6 lg:gap-8">
          {/* the trail, drawn in through a mask */}
          <svg aria-hidden="true" className="pointer-events-none absolute inset-0 size-full overflow-visible">
            <mask id={mask} maskUnits="userSpaceOnUse">
              <path
                d={trail}
                pathLength={1}
                fill="none"
                stroke="white"
                strokeWidth={14}
                className={cn(
                  '[stroke-dasharray:1] transition-[stroke-dashoffset] duration-[2.2s] ease-[cubic-bezier(0.45,0,0.25,1)]',
                  !seen && 'motion-safe:[stroke-dashoffset:1]',
                )}
              />
            </mask>
            <path d={trail} mask={`url(#${mask})`} fill="none" strokeWidth={2.5} strokeLinecap="round" strokeDasharray="0.1 8" className="stroke-orange" />
          </svg>

          {field.stops.map((s, i) => {
            const delay = { '--d': `${i * 0.5}s` } as CSSProperties
            return (
              <li key={s.src} className={cn('relative flex items-center gap-4 ps-12 sm:gap-6 sm:ps-16 md:block md:ps-0', i % 2 === 1 && 'md:mt-12')}>
                {/* stop number, the trail runs through it */}
                <span
                  data-pin
                  aria-hidden="true"
                  style={delay}
                  className={cn(
                    'absolute start-0 top-1/2 z-10 -mt-[17px] grid size-[34px] place-items-center rounded-full bg-orange text-[15px] font-bold text-forest-deep ring-4 ring-forest',
                    'transition-[scale] delay-(--d) duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] md:relative md:inset-auto md:mx-auto md:mt-0 md:mb-4 md:size-10 md:text-base',
                    !seen && 'motion-safe:scale-0',
                  )}
                >
                  {i + 1}
                </span>

                <div
                  style={delay}
                  className={cn(
                    'w-[36%] max-w-[180px] shrink-0 transition-[opacity,translate] delay-(--d) duration-700 ease-soft sm:w-[30%] md:w-auto md:max-w-none',
                    !seen && 'motion-safe:translate-y-4 motion-safe:opacity-0',
                  )}
                >
                  {/* photo in an arch, framed in its color */}
                  <div className={cn('rounded-t-full rounded-b-[18px] p-1.5 md:p-2', tones[i % tones.length])}>
                    <img
                      src={s.src}
                      alt={s.alt}
                      loading="lazy"
                      width={1600}
                      height={1200}
                      className="aspect-[4/5] w-full rounded-t-full rounded-b-[13px] object-cover md:aspect-[5/6]"
                    />
                  </div>
                </div>

                <div style={delay} className={cn('transition-opacity delay-(--d) duration-700 md:mt-4 md:text-center', !seen && 'motion-safe:opacity-0')}>
                  <h3 className="text-[16px] font-bold sm:text-lg">{s.title}</h3>
                  <p className="mt-1 text-[13px] leading-relaxed text-white/70 sm:text-sm md:mx-auto md:max-w-[22em]">{s.text}</p>
                </div>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}

// Trail through the [data-pin] centers, redrawn on resize
function useTrail(ref: RefObject<HTMLOListElement | null>) {
  const [d, setD] = useState('')

  useEffect(() => {
    const ol = ref.current
    if (!ol) return
    const draw = () => {
      const box = ol.getBoundingClientRect()
      const pts = [...ol.querySelectorAll('[data-pin]')].map((pin) => {
        const r = pin.getBoundingClientRect()
        return [r.left + r.width / 2 - box.left, r.top + r.height / 2 - box.top]
      })
      setD(
        pts
          .map(([x, y], i) => {
            if (i === 0) return `M${x} ${y}`
            const [px, py] = pts[i - 1]
            const mx = (px + x) / 2
            return `C${mx} ${py} ${mx} ${y} ${x} ${y}`
          })
          .join(''),
      )
    }
    draw()
    const watch = new ResizeObserver(draw)
    watch.observe(ol)
    return () => watch.disconnect()
  }, [ref])

  return d
}
