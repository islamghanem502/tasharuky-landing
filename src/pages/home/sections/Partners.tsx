import type { CSSProperties } from 'react'
import type { Partner, Partners as PartnersContent } from '@/types/content'
import { useInView } from '@/hooks/useInView'
import { cn } from '@/lib/utils'

type Props = { partners: PartnersContent }

// Partners: a quiet credits strip, logos with name and country
export default function Partners({ partners }: Props) {
  const { ref, seen } = useInView<HTMLUListElement>(0.4)

  return (
    <section id="partners" aria-labelledby="partners-title" className="bg-white pb-(--section-y)">
      <div className="wrap">
        <h2
          id="partners-title"
          className="flex items-center gap-4 font-display text-[15px] font-bold text-forest before:h-px before:flex-1 before:bg-line after:h-px after:flex-1 after:bg-line sm:gap-6 sm:text-lg"
        >
          {partners.title}
        </h2>

        <ul ref={ref} className="mx-auto mt-6 grid max-w-[880px] gap-3 sm:mt-8 sm:grid-cols-2 sm:gap-0 sm:divide-x sm:divide-line">
          {partners.items.map((p, i) => (
            <li
              key={p.name}
              style={{ '--d': `${i * 0.15}s` } as CSSProperties}
              className={cn(
                'transition-[opacity,translate] delay-(--d) duration-700 ease-soft sm:px-8',
                !seen && 'motion-safe:translate-y-3 motion-safe:opacity-0',
              )}
            >
              <PartnerCard partner={p} />
            </li>
          ))}
        </ul>

        <p className="mt-6 text-center text-[13.5px] text-muted sm:mt-8 sm:text-sm">
          {partners.invite.text}{' '}
          <a
            href={partners.invite.link.href}
            className="font-bold text-forest underline decoration-soil decoration-2 underline-offset-4 hover:decoration-forest"
          >
            {partners.invite.link.label}
          </a>
        </p>
      </div>
    </section>
  )
}

function PartnerCard({ partner }: { partner: Partner }) {
  const body = (
    <>
      <span className="grid size-[72px] shrink-0 place-items-center rounded-2xl bg-white p-2 shadow-[0_1px_2px_rgb(7_58_47/0.08),0_10px_22px_-14px_rgb(7_58_47/0.45)] ring-1 ring-line/70 sm:size-20">
        <img src={partner.logo} alt="" loading="lazy" className="max-h-full max-w-full object-contain" />
      </span>
      <span>
        <span className="block font-display text-[15px] leading-snug font-bold text-forest sm:text-base">{partner.name}</span>
        <span className="mt-1 block text-[13px] text-muted">{partner.place}</span>
      </span>
    </>
  )
  const box = 'flex items-center gap-4 rounded-2xl p-2'

  return partner.href ? (
    <a href={partner.href} target="_blank" rel="noreferrer" className={cn(box, 'transition-colors hover:bg-paper')}>
      {body}
    </a>
  ) : (
    <div className={box}>{body}</div>
  )
}
