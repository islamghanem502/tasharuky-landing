import type { LastCallContent } from '@/types/content'
import Button from '@/components/shared/Button'
import SectionHeading from '@/components/shared/SectionHeading'
import { useInView } from '@/hooks/useInView'
import { usePaths } from '@/hooks/usePaths'
import LitHome from './art/LitHome'

type Props = { call: LastCallContent }

// The last call: one small card before the footer, in one colour, with a home beside the words and the button
export default function LastCall({ call }: Props) {
  const paths = usePaths()
  const { ref, seen } = useInView<HTMLDivElement>(0.4)

  return (
    <section id="call" aria-labelledby="call-title" className="section-y">
      <div className="wrap">
        <div
          ref={ref}
          className="relative mx-auto max-w-[820px] overflow-hidden o-corners-26 bg-blue px-6 py-8 text-ivory [--focus:var(--color-gold)] sm:px-10 sm:py-10 sm:pe-72"
        >
          <SectionHeading id="call-title" heading={call} dark />
          <Button href={paths.link(call.cta.href)} className="mt-6">
            {call.cta.label}
          </Button>
          <LitHome seen={seen} className="absolute end-5 bottom-0 w-[94px] min-[380px]:w-[112px] sm:end-10 sm:w-[210px]" />
        </div>
      </div>
    </section>
  )
}
