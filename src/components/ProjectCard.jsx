import { useRef, useState } from 'react'
import { donate } from '../lib/donate'
import { money, number, percent } from '../lib/format'
import { ScrollTrigger, useGSAP } from '../lib/gsap'
import Button from './Button'
import Liquid from './Liquid'

// Progress panel colours by stage (text pairs pass 4.5:1 contrast).
const tones = {
  low: { '--panel': '#f9ebe8', '--liquid': '#b04236', '--liquid-ink': 'var(--color-brick)', '--liquid-on': '#fff' },
  mid: { '--panel': '#fcf3de', '--liquid': '#e2a530', '--liquid-ink': '#7a4f05', '--liquid-on': '#3d2a05' },
  high: { '--panel': 'var(--color-teal-soft)', '--liquid': 'var(--color-teal-dark)', '--liquid-ink': 'var(--color-teal-dark)', '--liquid-on': '#fff' },
}
const toneOf = (p) => (p >= 70 ? 'high' : p >= 35 ? 'mid' : 'low')

// Photo, name, amount raised (the circle fills when seen) and the donate button.
// The id project-<id> lets #project-<id> links scroll to the card.
export default function ProjectCard({ project }) {
  const ref = useRef(null)
  const [seen, setSeen] = useState(false)
  const { id, name, text, sector, image, goal, raised, backers } = project
  const progress = Math.floor(percent(raised, goal)) // floor: 99.6% never shows as 100%
  const done = progress >= 100
  const left = Math.max(0, goal - raised)

  // fill the circle the first time the card is seen
  useGSAP(() => {
    ScrollTrigger.create({ trigger: ref.current, start: 'top 60%', once: true, onEnter: () => setSeen(true) })
  })

  return (
    <article
      ref={ref}
      id={`project-${id}`}
      className="project-card group/card flex flex-col rounded-[22px] bg-surface p-2 shadow-card transition-shadow duration-300 hover:shadow-card-hover"
    >
      {/* photo inset 8px: inner radius 22 - 8 */}
      <div className="relative aspect-[16/10] overflow-hidden rounded-[14px] bg-[#e9edf0] select-none">
        {image ? (
          <img src={image} alt="" loading="lazy" draggable="false" className="size-full object-cover transition-[scale] duration-700 ease-soft group-hover/card:scale-[1.04]" />
        ) : (
          // no cover: tatreez placeholder
          <div className="grid size-full place-items-center bg-teal-soft" aria-hidden="true">
            <span className="tatreez block h-[21px] w-[168px] opacity-80" />
          </div>
        )}
        <span className={`absolute top-3.5 right-3.5 rounded-lg px-2.5 py-1 text-xs font-bold ${done ? 'bg-teal-dark text-white' : 'bg-white/94 text-teal-dark'}`}>
          {done ? 'مكتملة' : sector}
        </span>
      </div>

      <div className="flex flex-1 flex-col px-2.5 pt-4 pb-2">
        <div className="mb-3">
          <h3 className="text-xl leading-[1.4] font-extrabold">{name}</h3>
          {/* optional short text, two lines max */}
          {text && <p className="mt-1 line-clamp-2 text-sm leading-[1.6] text-muted">{text}</p>}
        </div>

        {/* panel and button pinned to the bottom so cards line up */}
        <div className="mt-auto mb-[18px] flex items-center gap-3.5 rounded-2xl bg-(--panel) p-3 [--liquid-empty:#fff]" style={tones[toneOf(progress)]}>
          <Liquid percent={progress} run={seen} />
          <div>
            <p className="text-[13px] font-bold text-(--liquid-ink)">{done ? 'اكتمل الهدف' : 'تم جمع'}</p>
            <p className="text-[22px] leading-[1.3] font-extrabold tabular-nums">{money(raised)}</p>
            <p className="text-[13px] text-muted tabular-nums">
              من {money(goal)} · {number(backers)} داعم
            </p>
          </div>
        </div>

        {done ? (
          <p className="grid h-11 place-items-center rounded-xl bg-teal-soft text-[15px] font-bold text-teal-dark">شكرًا لكل من ساهم في إكمالها</p>
        ) : (
          <div className="flex items-center justify-between gap-3">
            <Button small arrow onClick={() => donate({ project })}>
              ادعم الآن
            </Button>
            <p className="text-[13px] text-muted tabular-nums">
              باقي <b className="text-base font-extrabold text-brick">{money(left)}</b>
            </p>
          </div>
        )}
      </div>
    </article>
  )
}
