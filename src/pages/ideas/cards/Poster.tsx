import PrintGauge from '@/components/campaign/PrintGauge'
import { useInView } from '@/hooks/useInView'
import { left, money } from '@/lib/campaign'
import { Go, type CardProps } from './parts'

// 2. The photo is the card: the words sit on its foot, the print in its corner
export default function Poster({ campaign, name }: CardProps) {
  const { ref, seen } = useInView<HTMLAnchorElement>(0.35)
  return (
    <a ref={ref} href="#poster" className="group relative isolate block aspect-4/5 overflow-hidden rounded-[36px] bg-ink text-ivory">
      <img
        src={campaign.photo.src.replace('.webp', '_tall.webp')}
        alt={campaign.photo.alt}
        loading="lazy"
        className="absolute inset-0 -z-10 size-full object-cover transition-[scale] duration-700 ease-soft motion-safe:group-hover:scale-[1.04]"
      />
      <span className="absolute inset-x-0 bottom-0 -z-10 h-3/5 bg-linear-to-t from-ink via-ink/70 to-transparent" />
      <PrintGauge campaign={campaign} on={seen} className="absolute end-4 top-4 size-[76px]" />
      <div className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-3">
        <div>
          <h3 className="text-[26px]/[1.35] font-bold">{name}</h3>
          <p className="mt-0.5 text-[15px] tabular-nums">
            باقي <b className="text-lg font-bold text-gold">{money(left(campaign))}</b>
          </p>
        </div>
        <Go />
      </div>
    </a>
  )
}
