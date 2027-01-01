import CountButton from '@/components/giving/CountButton'
import GiftDrawing from '@/components/giving/GiftDrawing'
import { cn, money } from '@/lib/utils'
import type { Extra } from '@/types/content'

type Props = { extra: Extra; currency: string; count: number; onCount: (count: number) => void }

// A small gift to add: its drawing, name, price and how many
export default function ExtraTile({ extra, currency, count, onCount }: Props) {
  const { title, icon, price } = extra

  return (
    <div
      className={cn(
        'group/card relative flex h-full flex-col items-center rounded-[22px] bg-white px-3 pt-4 pb-3.5 text-center ring-inset transition-shadow duration-300 hover:shadow-cast',
        count ? 'ring-3 ring-green' : 'ring-1 ring-line',
      )}
    >
      <GiftDrawing
        icon={icon}
        className={cn(
          'w-[clamp(4.5rem,8vw,5.75rem)] overflow-visible drop-shadow-[3px_5px_4px_rgb(16_35_29/0.24)] transition-[scale,rotate] duration-500 ease-soft group-hover/card:scale-106 group-hover/card:-rotate-4',
          count && 'scale-106',
        )}
      />
      <h4 className="mt-2.5 text-base/snug font-bold text-ink">{title}</h4>
      <b dir="ltr" className="mt-0.5 mb-2.5 text-lg/snug font-bold text-green">
        {money(price, currency)}
      </b>
      <CountButton small title={title} count={count} onChange={onCount} className="mt-auto" />
    </div>
  )
}
