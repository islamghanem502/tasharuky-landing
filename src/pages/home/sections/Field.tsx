import { useEffect, useId, useState, type CSSProperties, type RefObject } from 'react'
import type { Field as FieldContent, Social } from '@/types/content'
import SocialLogo from '@/components/brand/SocialLogo'
import Underline from '@/components/brand/Underline'
import { useInView } from '@/hooks/useInView'
import { cn } from '@/lib/utils'

type Props = { field: FieldContent; socials: Social[] }

const drop = 'M12 2.5C12 2.5 5 11.5 5 16.5A7 7 0 0 0 19 16.5C19 11.5 12 2.5 12 2.5Z'

// From the field: the path of a donation, photo stops on a dotted trail
export default function Field({ field, socials }: Props) {
  const { ref, seen } = useInView<HTMLOListElement>(0.25)
  const trail = useTrail(ref)
  const mask = `trail${useId().replace(/[^\w-]/g, '')}`

  return (
    <section id="field" aria-labelledby="field-title" className="section-y bg-paper">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
          <div>
            <p className="text-[13px] font-bold text-rust sm:text-sm">{field.tag}</p>
            <h2 id="field-title" className="mt-2 font-display text-[clamp(1.7rem,3.2vw,2.6rem)] leading-tight font-bold text-forest">
              {field.title} <Underline className="fill-soil">{field.accent}</Underline>
            </h2>
            <p className="mt-4 max-w-[34em] text-[15px] text-muted sm:text-base">{field.text}</p>
          </div>
          <div className="flex items-center gap-3.5">
            <p className="text-[14px] font-bold text-forest sm:text-[15px]">{field.follow.label}</p>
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
                        className="grid size-10 place-items-center rounded-xl bg-white shadow-[0_1px_2px_rgb(7_58_47/0.08),0_8px_18px_-10px_rgb(7_58_47/0.4)] transition-[translate,box-shadow] duration-300 ease-soft hover:-translate-y-0.5 hover:shadow-[0_1px_2px_rgb(7_58_47/0.08),0_14px_22px_-12px_rgb(7_58_47/0.5)] sm:size-11"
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

        <ol ref={ref} className="relative mt-8 grid gap-4 sm:gap-5 md:mt-12 md:grid-cols-4 md:gap-6">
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
            <path d={trail} mask={`url(#${mask})`} fill="none" strokeWidth={2.5} strokeLinecap="round" strokeDasharray="0.1 8" className="stroke-soil" />
          </svg>

          {field.stops.map((s, i) => {
            const delay = { '--d': `${i * 0.5}s` } as CSSProperties
            return (
              <li key={s.src} className={cn('relative flex items-center gap-3.5 ps-12 sm:gap-5 sm:ps-16 md:block md:ps-0', i % 2 === 1 && 'md:mt-12')}>
                {/* stop mark: a drop, the trail runs through its bulb */}
                <span
                  aria-hidden="true"
                  style={delay}
                  className={cn(
                    'absolute start-0 top-1/2 z-10 -mt-[34px] h-[51px] w-[34px] origin-[50%_66.7%] md:relative md:inset-auto md:mx-auto md:mt-0 md:mb-3 md:block md:h-[60px] md:w-10',
                    'transition-[scale] delay-(--d) duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)]',
                    !seen && 'motion-safe:scale-0',
                  )}
                >
                  <svg
                    viewBox="5 2.5 14 21"
                    strokeWidth={2.4}
                    className="absolute inset-0 size-full overflow-visible fill-soil stroke-paper [paint-order:stroke]"
                  >
                    <path d={drop} />
                  </svg>
                  <span
                    data-pin
                    className="absolute inset-x-0 bottom-0 grid aspect-square place-items-center font-display text-[15px] font-bold text-white md:text-base"
                  >
                    {i + 1}
                  </span>
                </span>

                <div
                  style={delay}
                  className={cn(
                    'w-[42%] shrink-0 transition-[opacity,translate] delay-(--d) duration-700 ease-soft sm:w-[38%] md:w-auto',
                    !seen && 'motion-safe:translate-y-4 motion-safe:opacity-0',
                  )}
                >
                  <div
                    className={cn(
                      'rounded-2xl bg-white p-1 shadow-[0_1px_2px_rgb(7_58_47/0.08),0_18px_34px_-20px_rgb(7_58_47/0.45)] md:p-1.5',
                      'transition-[rotate] duration-500 ease-soft hover:rotate-0',
                      i % 2 ? 'md:rotate-[1.2deg]' : 'md:-rotate-[1.2deg]',
                    )}
                  >
                    <img src={s.src} alt={s.alt} loading="lazy" width={1600} height={1200} className="aspect-[4/3] w-full rounded-xl object-cover" />
                  </div>
                </div>

                <div style={delay} className={cn('transition-opacity delay-(--d) duration-700 md:mt-4 md:text-center', !seen && 'motion-safe:opacity-0')}>
                  <h3 className="font-display text-[16px] font-bold text-forest sm:text-lg">{s.title}</h3>
                  <p className="mt-1 text-[13px] leading-relaxed text-muted sm:text-sm md:mx-auto md:max-w-[22em]">{s.text}</p>
                </div>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}

// SVG path through the centers of the [data-pin] marks, redrawn on resize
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
