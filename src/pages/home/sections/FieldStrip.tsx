import type { Field } from '@/types/content'
import Underline from '@/components/brand/Underline'
import Eyebrow from '@/components/shared/Eyebrow'
import Reveal from '@/components/shared/Reveal'
import { cn } from '@/lib/utils'

type Props = { field: Field }

// Field photos in a row that drifts slowly and holds on hover. The row is shown twice so the loop
// has no seam. With reduced motion it stands still and scrolls by hand.
export default function FieldStrip({ field }: Props) {
  const row = (copy: boolean) => (
    <ul aria-hidden={copy || undefined} className={cn('flex shrink-0 gap-4 pe-4 sm:gap-5 sm:pe-5', copy && 'motion-reduce:hidden')}>
      {field.photos.map((p) => (
        <li key={p.src} className="shrink-0">
          <img src={p.src} alt={copy ? '' : p.alt} loading="lazy" draggable={false} className="aspect-[4/3] h-48 w-auto rounded-[20px] object-cover sm:h-64" />
        </li>
      ))}
    </ul>
  )

  return (
    <section aria-labelledby="field-title" className="section-y overflow-hidden bg-white">
      <Reveal className="wrap max-w-[40em] lg:max-w-none">
        <Eyebrow>{field.lead}</Eyebrow>
        <h2 id="field-title" className="mt-2 text-[clamp(1.7rem,3.2vw,2.6rem)] leading-tight font-bold text-forest">
          {field.title} <Underline className="fill-green">{field.accent}</Underline>
        </h2>
        <p className="mt-4 max-w-[36em] text-[15px] text-muted sm:text-base">{field.text}</p>
      </Reveal>

      <div className="group/strip mt-8 [mask-image:linear-gradient(to_right,transparent,black_5%,black_95%,transparent)] sm:mt-10 motion-reduce:no-scrollbar motion-reduce:overflow-x-auto">
        <div className="flex w-max animate-marquee group-hover/strip:pause motion-reduce:animate-none rtl:[--flow:1]">
          {row(false)}
          {row(true)}
        </div>
      </div>
    </section>
  )
}
