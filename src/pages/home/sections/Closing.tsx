import type { Closing as ClosingContent } from '@/types/content'
import Underline from '@/components/brand/Underline'
import Button from '@/components/shared/Button'
import { useInView } from '@/hooks/useInView'
import Sapling from './Sapling'

type Props = { closing: ClosingContent; donateHref: string }

// Last call: a light card, an olive sapling growing from its bottom edge. Kept clear of the footer.
export default function Closing({ closing, donateHref }: Props) {
  const { ref, seen } = useInView<HTMLDivElement>(0.4)

  return (
    <section id="closing" aria-labelledby="closing-title" className="bg-white pb-(--section-y)">
      <div className="wrap">
        <div
          ref={ref}
          className="flex items-end gap-3 overflow-hidden rounded-[26px] border border-line bg-paper ps-6 pt-8 shadow-lift sm:gap-8 sm:rounded-[32px] sm:ps-10 sm:pt-11 lg:ps-14 lg:pt-14"
        >
          <div className="min-w-0 flex-1 pb-8 sm:pb-11 lg:pb-14">
            <p className="flex items-center gap-2 text-[13px] font-bold text-clay sm:text-sm">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-orange" />
              {closing.lead}
            </p>
            <h2 id="closing-title" className="mt-2 text-[clamp(1.6rem,3.4vw,2.75rem)] leading-[1.35] font-bold text-balance text-forest">
              {closing.title} <Underline className="fill-orange">{closing.accent}</Underline>
            </h2>
            <p className="mt-4 max-w-[34em] text-[15px] text-muted sm:text-[17px]">{closing.text}</p>
            <Button href={donateHref} className="mt-6 sm:mt-8">
              {closing.cta}
            </Button>
          </div>

          <Sapling seen={seen} className="-mb-px w-[88px] shrink-0 me-2 sm:w-[140px] sm:me-6 lg:w-[180px] lg:me-12" />
        </div>
      </div>
    </section>
  )
}
