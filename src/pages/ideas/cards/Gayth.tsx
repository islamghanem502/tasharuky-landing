import '@fontsource-variable/cairo'
import './gayth.css'
import type { CSSProperties } from 'react'
import { Basket, BookOpenText, Drop, HandHeart, type Icon } from '@phosphor-icons/react'
import { posters } from './gaythPosters'
import { left, money, pct } from '@/lib/campaign'
import type { CardProps } from './parts'
import { useCountUp } from './useCountUp'

// Category, icon and last day, as on the Gayth site
const facts: Record<string, { Icon: Icon; category: string; ends?: string }> = {
  water: { Icon: Drop, category: 'صحة وطوارئ', ends: '2026-12-31' },
  food: { Icon: Basket, category: 'توفير الطعام', ends: '2026-12-25' },
  clothing: { Icon: HandHeart, category: 'صحة وطوارئ', ends: '2027-01-15' },
  winter: { Icon: HandHeart, category: 'صحة وطوارئ', ends: '2027-01-12' },
  school: { Icon: BookOpenText, category: 'التعليم' },
}

const daysLeft = (ends?: string) => (ends ? Math.max(0, Math.ceil((new Date(ends).getTime() - Date.now()) / 864e5)) : 0)
const daysText = (n: number) => (n === 1 ? 'باقي يوم واحد' : n === 2 ? 'باقي يومان' : n <= 10 ? `باقي ${n} أيام` : `باقي ${n} يومًا`)

// Red-orange far from the goal, amber half way, green at the goal
const levelColor = (v: number) => (v <= 50 ? `color-mix(in oklab, #d4572a ${100 - v * 2}%, #d18e1c)` : `color-mix(in oklab, #d18e1c ${200 - v * 2}%, #027e58)`)

// The card of the Gayth Al-Khayre site as it is there, in its own colours, font and posters. Only here to compare with.
export default function Gayth({ campaign }: CardProps) {
  const { Icon, category, ends } = facts[campaign.id]
  const days = daysLeft(ends)

  return (
    <article className="group/card flex h-full flex-col rounded-[22px] bg-white p-2 font-['Cairo_Variable'] text-base/[1.8] text-[#1d1f22] shadow-[0_1px_2px_rgb(7_58_47/0.04),0_14px_38px_-16px_rgb(7_58_47/0.2)] ring-1 ring-[#013c2a]/[.04] transition-shadow duration-300 hover:shadow-[0_1px_2px_rgb(7_58_47/0.04),0_20px_44px_-18px_rgb(7_58_47/0.34)]">
      <div className="photo-sweep relative aspect-[16/10] overflow-hidden rounded-[14px] bg-[#f4f3f0]">
        <img
          src={posters[campaign.id]}
          alt=""
          loading="lazy"
          className="size-full object-cover transition-[scale] duration-700 ease-soft motion-safe:group-hover/card:scale-[1.04]"
        />
        <span className="absolute start-3 top-3 flex items-center gap-1.5 rounded-lg bg-white/95 px-2.5 py-1 text-xs font-bold text-[#26292c]">
          <Icon aria-hidden="true" weight="duotone" size={16} className="text-[#039d6e] [&_[opacity]]:fill-[#81cfb7] [&_[opacity]]:opacity-60" />
          {category}
        </span>
        {days > 0 && (
          <span className="absolute end-3 top-3 rounded-lg bg-[#26292c]/80 px-2.5 py-1 text-xs font-bold text-white backdrop-blur-sm">{daysText(days)}</span>
        )}
      </div>

      <div className="flex flex-1 flex-col px-2.5 pt-4 pb-2">
        <h3 className="line-clamp-2 text-lg leading-snug font-bold text-[#26292c]">
          <a href="#gayth" className="transition-colors hover:text-[#027e58]">
            {campaign.title}
          </a>
        </h3>

        <div className="mt-auto pt-4">
          <div className="flex items-center gap-3.5 rounded-2xl bg-[#f4f3f0] p-3">
            <Liquid value={pct(campaign)} />
            <div className="min-w-0">
              <p className="text-[13px] font-semibold text-[#6c7075]">جُمع</p>
              <p className="text-[22px] leading-[1.3] font-extrabold text-[#26292c] tabular-nums">{money(campaign.raised)}</p>
              <p className="text-[13px] text-[#6c7075] tabular-nums">
                من {money(campaign.target)} · {campaign.donors} مساهمًا
              </p>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <a
              href="#gayth"
              className="group relative isolate inline-flex h-10 shrink-0 items-center justify-center gap-3.5 overflow-hidden rounded-[9px] border-[1.5px] border-transparent bg-[#027e58] ps-4 pe-[5px] text-[14px] leading-none font-bold whitespace-nowrap text-white shadow-[0_10px_24px_-14px_rgb(2_126_88/0.55)] transition-[box-shadow,scale] duration-300 before:absolute before:inset-0 before:-z-10 before:origin-right before:scale-x-0 before:bg-[#013c2a] before:transition-transform before:duration-500 hover:before:scale-x-100 active:scale-[0.98] motion-reduce:before:transition-none lg:h-11 lg:ps-[18px] lg:text-[15px]"
            >
              <span className="leading-[1.6]">ساهم الآن</span>
              <span aria-hidden="true" className="grid size-[30px] shrink-0 place-items-center rounded-[6px] bg-white text-[#027e58] lg:size-[34px]">
                <svg viewBox="0 0 24 24" className="size-[18px] fill-none stroke-current" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
                  <path d="M17 17 7 7M7 16V7h9" />
                </svg>
              </span>
            </a>
            <p className="text-[13px] text-[#6c7075] tabular-nums">
              باقي <b className="text-base font-extrabold text-[#26292c]">{money(left(campaign))}</b>
            </p>
          </div>
        </div>
      </div>
    </article>
  )
}

// Circle that fills to `value` % when seen, with a moving wave on top; the number turns white where the liquid covers it
function Liquid({ value }: { value: number }) {
  const { ref, values } = useCountUp<HTMLSpanElement>([value], 1600)
  const level = `${values[0]}%`
  const style = { '--level': level, '--liquid': levelColor(values[0]) } as CSSProperties

  return (
    <span ref={ref} className="relative size-16 flex-none overflow-hidden rounded-full bg-white ring-1 ring-black/5" style={style}>
      <span className="absolute inset-x-0 bottom-0 h-(--level) bg-(--liquid)">
        <svg
          aria-hidden="true"
          viewBox="0 0 120 8"
          preserveAspectRatio="none"
          className="absolute bottom-[calc(100%-1px)] left-0 h-1.5 w-[200%] fill-(--liquid) motion-safe:animate-[gayth-wave_2.6s_linear_infinite]"
        >
          <path d="M0 4Q15 0 30 4T60 4T90 4T120 4V8H0Z" />
        </svg>
      </span>
      <b
        dir="ltr"
        className="absolute inset-0 grid place-items-center bg-[linear-gradient(to_top,#fff_var(--level),#26292c_var(--level))] bg-clip-text text-base font-extrabold text-transparent tabular-nums"
      >
        {level}
      </b>
    </span>
  )
}
