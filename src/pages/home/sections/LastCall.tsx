import type { LastCallContent } from '@/types/content'
import Button from '@/components/shared/Button'
import { useInView } from '@/hooks/useInView'
import { usePaths } from '@/hooks/usePaths'
import MissingDot from './art/MissingDot'

type Props = { call: LastCallContent }

// The last call: one small card before the footer. The words and the button, beside the organization's name with a dot missing
export default function LastCall({ call }: Props) {
  const paths = usePaths()
  const { ref, seen } = useInView<HTMLDivElement>(0.6)
  const [first, second] = call.title

  return (
    <section id="call" aria-labelledby="call-title" className="section-y">
      <div className="wrap">
        <div
          ref={ref}
          className="group/call mx-auto flex max-w-[760px] items-center gap-4 o-corners-26 bg-crimson px-6 py-6 text-ivory [--focus:var(--color-gold)] sm:gap-10 sm:px-9 sm:py-7"
        >
          <div className="flex-1">
            <h2 id="call-title" className="text-[clamp(1.25rem,2.2vw,1.625rem)] leading-[1.4] font-bold en:leading-[1.2]">
              {first} <br className="sm:hidden" />
              {second}
            </h2>
            <p className="mt-1 text-[15px]/[1.65] text-pretty text-ivory/90">{call.text}</p>
            <Button href={paths.link(call.cta.href)} className="mt-4 h-12 md:ps-5 md:pe-1.5" arrowClassName="size-9">
              {call.cta.label}
            </Button>
          </div>
          <MissingDot seen={seen} className="w-[84px] shrink-0 sm:me-3 sm:w-[112px]" />
        </div>
      </div>
    </section>
  )
}
