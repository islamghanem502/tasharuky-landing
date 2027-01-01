import { Check } from '@phosphor-icons/react'
import GiftDrawing from '@/components/giving/GiftDrawing'
import { money } from '@/lib/utils'
import type { Extra } from '@/types/content'

type Props = { extra: Extra; currency: string; on: boolean; onChange: (on: boolean) => void }

// A small gift to add: its drawing, name and price. Press to add it, press again to take it out.
export default function ExtraTile({ extra, currency, on, onChange }: Props) {
  const { title, icon, price } = extra

  return (
    <label className="group/extra relative flex h-full cursor-pointer flex-col items-center rounded-[22px] border border-line bg-white px-2 pt-4 pb-3.5 text-center outline-3 -outline-offset-3 outline-transparent transition-[outline-color,box-shadow] duration-300 hover:shadow-cast has-checked:outline-green has-focus-visible:outline-ink">
      <input
        type="checkbox"
        checked={on}
        onChange={(e) => onChange(e.target.checked)}
        className="absolute inset-0 cursor-pointer appearance-none rounded-[22px] outline-none"
      />
      <GiftDrawing
        icon={icon}
        className="w-[clamp(4.5rem,8vw,5.75rem)] overflow-visible drop-shadow-[3px_5px_4px_rgb(16_35_29/0.24)] transition-[scale,rotate] duration-500 ease-soft group-hover/extra:scale-106 group-hover/extra:-rotate-4 group-has-checked/extra:scale-106"
      />
      <span className="mt-2.5 text-base/snug font-bold text-ink">{title}</span>
      <span dir="ltr" className="mt-0.5 text-base/snug font-bold text-green">
        {'+ ' + money(price, currency)}
      </span>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute end-2.5 top-2.5 grid size-7 place-items-center rounded-full ring-2 ring-ink/20 transition-[background-color,box-shadow] duration-300 ring-inset group-has-checked/extra:bg-yellow group-has-checked/extra:ring-yellow"
      >
        <Check weight="bold" className="size-4 scale-0 text-ink transition-[scale] duration-300 group-has-checked/extra:scale-100" />
      </span>
    </label>
  )
}
