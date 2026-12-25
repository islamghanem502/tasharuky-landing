import Ridges from '@/components/campaign/Ridges'
import { useInView } from '@/hooks/useInView'
import { left, money, pct } from '@/lib/campaign'
import type { CardProps } from './parts'

// 1. No box and nothing over the photo: a photo, then two quiet rows
export default function Calm({ campaign, name, line }: CardProps) {
  const { ref, seen } = useInView<HTMLAnchorElement>(0.35)
  return (
    <a ref={ref} href="#calm" className="group block">
      <img src={campaign.photo.src} alt={campaign.photo.alt} loading="lazy" className="aspect-4/3 w-full rounded-[32px] object-cover" />
      <div className="mt-4 flex items-center gap-3 px-1">
        <div className="min-w-0 flex-1">
          <h3 className="text-[22px]/[1.4] font-bold text-blue">{name}</h3>
          <p className="truncate text-[15px]">{line}</p>
        </div>
        <Ridges campaign={campaign} on={seen} lit="fill-crimson" rest="fill-crimson/15" className="w-12 shrink-0" />
      </div>
      <div className="mt-3 flex items-center justify-between border-t border-line px-1 pt-3">
        <p className="text-[15px] tabular-nums">
          باقي <b className="text-lg font-bold text-ink">{money(left(campaign))}</b>
          <span className="sr-only">، اكتمل {pct(campaign)}%</span>
        </p>
        <span className="grid h-11 place-items-center rounded-full bg-gold px-5 text-[15px] font-semibold text-ink transition-colors duration-300 group-hover:bg-crimson group-hover:text-ivory">
          اترك أثرك
        </span>
      </div>
    </a>
  )
}
