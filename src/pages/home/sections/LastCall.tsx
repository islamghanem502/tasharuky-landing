import type { LastCallContent } from '@/types/content'
import Button from '@/components/shared/Button'
import SectionHeading from '@/components/shared/SectionHeading'
import { usePaths } from '@/hooks/usePaths'

type Props = { call: LastCallContent }

// The last call, on the hero's crimson: the button is the core of a fingerprint, and the ridges spread from it.
// They light up when the button is about to be pressed
export default function LastCall({ call }: Props) {
  const paths = usePaths()

  return (
    <section id="call" aria-labelledby="call-title" className="group/call relative isolate overflow-hidden bg-crimson text-center text-ivory">
      <div className="wrap flex flex-col items-center pt-14 pb-16 md:pt-20 md:pb-24">
        <SectionHeading id="call-title" heading={call} dark center />

        <div className="relative mt-8">
          {/* the core of the print, at 62% of its height, sits right behind the button */}
          <img
            src="/images/brand/touch-ridges.webp"
            alt=""
            width={1200}
            height={1440}
            loading="lazy"
            className="pointer-events-none absolute top-1/2 left-1/2 -z-10 h-auto w-[620px] max-w-none -translate-x-1/2 -translate-y-[62%] opacity-[.16] transition-opacity duration-500 group-has-[a:focus-visible]/call:opacity-45 group-has-[a:hover]/call:opacity-45 md:w-[960px]"
          />
          <Button href={paths.link(call.cta.href)} className="shadow-[0_12px_40px_rgb(0_0_0/.25)]">
            {call.cta.label}
          </Button>
        </div>
      </div>
    </section>
  )
}
