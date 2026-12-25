import PrintGauge from '@/components/campaign/PrintGauge'
import { useInView } from '@/hooks/useInView'
import { left, money } from '@/lib/campaign'
import type { CardProps } from './parts'

// 3. The dot of the brand's pattern: a round photo with the print stamped on its edge, and centred words
export default function Round({ campaign, name }: CardProps) {
  const { ref, seen } = useInView<HTMLAnchorElement>(0.35)
  return (
    <a ref={ref} href="#round" className="group block text-center">
      <div className="relative">
        <img
          src={campaign.photo.src}
          alt={campaign.photo.alt}
          loading="lazy"
          className="aspect-square w-full rounded-full object-cover ring-0 ring-gold transition-[box-shadow] duration-300 group-hover:ring-4"
        />
        <PrintGauge campaign={campaign} on={seen} className="absolute end-1 bottom-1 size-20 ring-6 ring-page" />
      </div>
      <h3 className="mt-4 text-[22px]/[1.4] font-bold text-blue">{name}</h3>
      <p className="text-[15px] tabular-nums">
        باقي <b className="text-lg font-bold text-ink">{money(left(campaign))}</b>
      </p>
      <p className="mt-1 font-semibold text-crimson underline decoration-gold decoration-2 underline-offset-8 transition-colors duration-300 group-hover:decoration-crimson">
        اترك أثرك
      </p>
    </a>
  )
}
