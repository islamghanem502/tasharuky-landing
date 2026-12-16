import type { CSSProperties } from 'react'
import { ArrowLeft } from '@phosphor-icons/react'
import type { Partner, Partners as PartnersContent } from '@/types/content'
import Underline from '@/components/brand/Underline'
import BrandIcon from '@/components/shared/BrandIcon'
import { useInView } from '@/hooks/useInView'
import { cn } from '@/lib/utils'

type Props = { partners: PartnersContent }

const shadow = 'shadow-[0_2px_6px_rgb(7_58_47/0.05),0_26px_50px_-30px_rgb(7_58_47/0.5)]'

// Partners as small cards: logo, name and where they are. A row that scrolls on phones.
export default function Partners({ partners }: Props) {
  const { ref, seen } = useInView<HTMLUListElement>(0.3)

  return (
    <section id="partners" aria-labelledby="partners-title" className="section-y bg-white">
      <div className="wrap">
        <p className="flex items-center gap-2 text-[13px] font-bold text-clay sm:text-sm">
          <span aria-hidden="true" className="size-1.5 rounded-full bg-orange" />
          {partners.lead}
        </p>
        <h2 id="partners-title" className="mt-2 text-[clamp(1.7rem,3.2vw,2.6rem)] leading-tight font-bold text-forest">
          {partners.title} <Underline className="fill-orange">{partners.accent}</Underline>
        </h2>

        <ul
          ref={ref}
          className="no-scrollbar relative -mx-(--gutter) mt-6 -mb-6 flex snap-x snap-mandatory scroll-px-(--gutter) gap-3 overflow-x-auto px-(--gutter) pt-1 pb-12 sm:mx-0 sm:mt-8 sm:mb-0 sm:grid sm:grid-cols-3 sm:gap-5 sm:overflow-visible sm:p-0 lg:grid-cols-5"
        >
          {partners.items.map((p, i) => (
            <li
              key={p.name}
              style={{ '--d': `${i * 0.1}s` } as CSSProperties}
              className={cn(
                'w-[44%] max-w-[200px] shrink-0 snap-start transition-[opacity,translate] delay-(--d) duration-700 ease-soft sm:w-auto sm:max-w-none',
                !seen && 'motion-safe:translate-y-3 motion-safe:opacity-0',
              )}
            >
              <PartnerCard partner={p} />
            </li>
          ))}
        </ul>

        <p className="mx-auto mt-8 flex w-fit max-w-full flex-wrap items-center justify-center gap-x-3 gap-y-1 rounded-full bg-paper px-5 py-3 text-center text-[13.5px] text-ink/80 sm:mt-10 sm:text-sm">
          {partners.invite.text}
          <a
            href={partners.invite.link.href}
            className="inline-flex items-center gap-1.5 font-bold text-forest underline decoration-orange decoration-2 underline-offset-4 hover:decoration-forest"
          >
            {partners.invite.link.label}
            <ArrowLeft aria-hidden="true" weight="bold" className="size-3.5 ltr:rotate-180" />
          </a>
        </p>
      </div>
    </section>
  )
}

// Logo in a white tile, or the partner's field as an icon until its logo comes
function PartnerCard({ partner }: { partner: Partner }) {
  const body = (
    <>
      {partner.logo ? (
        <span className="grid size-20 place-items-center rounded-2xl bg-white p-2 ring-1 ring-line/70">
          <img src={partner.logo} alt="" loading="lazy" className="max-h-full max-w-full object-contain" />
        </span>
      ) : (
        partner.icon && (
          <span className="grid size-20 place-items-center rounded-2xl bg-green-pale">
            <BrandIcon name={partner.icon} className="size-9 text-forest" />
          </span>
        )
      )}
      <span className="mt-4 block text-[15px] leading-snug font-bold text-balance text-forest">{partner.name}</span>
      <span className="mt-1.5 block text-[13px] text-muted">{partner.place}</span>
    </>
  )
  const box = cn('flex h-full flex-col items-center rounded-[24px] bg-white px-4 pt-5 pb-5 text-center ring-1 ring-forest/[.05]', shadow)

  return partner.href ? (
    <a href={partner.href} target="_blank" rel="noreferrer" className={cn(box, 'transition-[translate] duration-300 ease-soft hover:-translate-y-1')}>
      {body}
    </a>
  ) : (
    <div className={box}>{body}</div>
  )
}
