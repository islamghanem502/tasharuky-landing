import PrintGauge from '@/components/campaign/PrintGauge'
import { useInView } from '@/hooks/useInView'
import { left, money } from '@/lib/campaign'
import type { CardProps } from './parts'

// 4. A lying pill, the shape of the brand's pattern: photo at one end, the print at the other
export default function Pill({ campaign, name }: CardProps) {
  const { ref, seen } = useInView<HTMLAnchorElement>(0.35)
  return (
    <a
      ref={ref}
      href="#pill"
      className="group grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 rounded-full bg-ivory p-2 ring-1 ring-line transition-[box-shadow] duration-300 hover:ring-2 hover:ring-gold sm:gap-4 sm:p-2.5"
    >
      <img src={campaign.photo.src} alt={campaign.photo.alt} loading="lazy" className="size-22 rounded-full object-cover sm:size-34" />
      <div>
        <h3 className="text-lg/[1.4] font-bold text-blue sm:text-[22px]/[1.4]">{name}</h3>
        <p className="text-sm tabular-nums sm:text-[15px]">
          باقي <b className="font-bold text-ink sm:text-lg">{money(left(campaign))}</b>
        </p>
      </div>
      <PrintGauge campaign={campaign} on={seen} className="size-[72px] sm:me-3 sm:size-22" />
    </a>
  )
}
