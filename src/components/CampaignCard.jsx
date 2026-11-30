import { useRef, useState } from 'react'
import { donate } from '../lib/donate'
import { money, number, percent } from '../lib/format'
import { ScrollTrigger, useGSAP } from '../lib/gsap'
import Button from './Button'
import Liquid from './Liquid'

// How far a campaign is, as colours for its progress panel (every text pair checked at 4.5:1 or more):
// low = needs help most, mid = on its way, high = almost there, done = reached its goal.
const tones = {
  low: { '--panel': '#f9ebe8', '--liquid': '#b04236', '--liquid-ink': 'var(--color-brick)', '--liquid-on': '#fff' },
  mid: { '--panel': '#fcf3de', '--liquid': '#e2a530', '--liquid-ink': '#7a4f05', '--liquid-on': '#3d2a05' },
  high: { '--panel': 'var(--color-teal-soft)', '--liquid': 'var(--color-teal-dark)', '--liquid-ink': 'var(--color-teal-dark)', '--liquid-on': '#fff' },
}
const toneOf = (p) => (p >= 70 ? 'high' : p >= 35 ? 'mid' : 'low')

// Photo (framed inside the card), name and short text, how much is raised (the circle fills when the
// card is seen), then the donate button with what is still needed.
// A link to #campaign-<id> scrolls the page and the row to this card.
export default function CampaignCard({ campaign }) {
  const ref = useRef(null)
  const [seen, setSeen] = useState(false)
  const { id, name, text, sector, image, goal, raised, backers } = campaign
  const progress = Math.floor(percent(raised, goal)) // whole numbers, so 99.6% never shows as 100%
  const done = progress >= 100
  const left = Math.max(0, goal - raised)

  // the circle fills the first time the card is 40% on screen (also when the row slides it in)
  useGSAP(() => {
    ScrollTrigger.create({ trigger: ref.current, start: 'top 60%', once: true, onEnter: () => setSeen(true) })
  })

  return (
    <article
      ref={ref}
      id={`campaign-${id}`}
      className="campaign-card group/card flex flex-col rounded-[22px] bg-surface p-2 shadow-card transition-shadow duration-300 hover:shadow-card-hover"
    >
      {/* the photo sits inside an 8px frame; its corners follow the card's (22 - 8 = 14) */}
      <div className="relative aspect-[16/10] overflow-hidden rounded-[14px] bg-[#e9edf0] select-none">
        {image ? (
          <img src={image} alt="" loading="lazy" draggable="false" className="size-full object-cover transition-[scale] duration-700 ease-soft group-hover/card:scale-[1.04]" />
        ) : (
          // no cover for this campaign: a quiet panel with a band of tatreez instead of a broken image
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
          {/* two lines at most; many campaigns on the site have no short text, so it is left out then */}
          {text && <p className="mt-1 line-clamp-2 text-sm leading-[1.6] text-muted">{text}</p>}
        </div>

        {/* the panel and the button sit at the bottom, so cards side by side line up whatever their text.
            The panel takes the colour of how far the campaign is; the circle stays white above the liquid */}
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
            <Button small arrow onClick={() => donate({ campaign })}>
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
