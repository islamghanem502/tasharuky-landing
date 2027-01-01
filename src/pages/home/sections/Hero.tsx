import Button from '@/components/shared/Button'
import Picture from '@/components/shared/Picture'
import { useAway } from '@/hooks/useAway'
import Balloons from '@/pages/home/sections/parts/Balloons'
import Bunting from '@/pages/home/sections/parts/Bunting'
import GoalBar from '@/pages/home/sections/parts/GoalBar'
import type { GiftsContent, HeroContent } from '@/types/content'

type Props = { content: HeroContent; gifts: GiftsContent; eid: string } // eid: first day of Eid, YYYY-MM-DD

// Entrance: the lines rise one after the other
const rise = (delay: number) => ({ animationDelay: `${delay}s` })
const enter = 'motion-safe:animate-rise'

// Hero, as a painted wall dressed for Eid: the title and the goal on one side, the giver and the child on the other. On phones the picture goes below the text.
export default function Hero({ content, gifts, eid }: Props) {
  const ref = useAway<HTMLElement>()
  const { lead, rest, text, primary, secondary, photo } = content

  return (
    <section
      ref={ref}
      id="top"
      className="relative isolate flex min-h-svh flex-col overflow-hidden bg-wall text-white [--focus:var(--color-yellow)] side:min-h-[min(100svh,940px)] side:flex-row side:items-center"
    >
      <Bunting />
      <Balloons />
      <div className="relative z-10 wrap pt-[calc(var(--nav-h)+42px)] en:pt-[calc(var(--nav-h)+62px)] side:pt-[calc(var(--nav-h)+12px)] side:pb-10">
        <div className="side:max-w-[43vw] xl:max-w-[640px]">
          <h1 className="font-bold">
            <span
              style={rise(0)}
              className={`${enter} block text-[clamp(4rem,min(10vw,17svh),8.5rem)] leading-[1.3] en:text-[clamp(3.5rem,min(7.4vw,14svh),6.25rem)] en:leading-none`}
            >
              {lead}
            </span>{' '}
            <span
              style={rise(0.12)}
              className={`${enter} block text-[clamp(1.75rem,min(4.4vw,7.6svh),3.75rem)] leading-[1.5] text-balance en:mt-3 en:max-w-[12em] en:leading-[1.1]`}
            >
              {rest[0]}{' '}
              <span className="inline-block -rotate-2 rounded-[0.2em] bg-red px-[0.24em] pb-[0.06em] leading-[1.35] shadow-[4px_5px_0_rgb(16_35_29/0.28)]">
                {rest[1]}
              </span>{' '}
              {rest[2]}
            </span>
          </h1>
          <p style={rise(0.24)} className={`${enter} mt-5 max-w-[28em] text-base lg:text-lg/[1.85]`}>
            {text}
          </p>
          <div style={rise(0.36)} className={`${enter} mt-7 flex flex-wrap gap-2.5 sm:gap-3 lg:mt-8`}>
            <Button light href={primary.href}>
              {primary.label}
            </Button>
            <Button light href={secondary.href} variant="quiet">
              {secondary.label}
            </Button>
          </div>
          <div style={rise(0.48)} className={`${enter} mt-7`}>
            <GoalBar raised={gifts.raised} target={gifts.target} currency={gifts.currency} eid={eid} />
          </div>
        </div>
      </div>

      {/* The file is transparent and holds its own shadows. They fall on the wall. */}
      <figure className="relative mx-auto mt-8 mb-[20vw] aspect-[1560/976] w-[min(90%,76svh)] side:absolute side:end-[max(5.5vw,50vw-790px)] side:top-[calc(50%+var(--nav-h)/2)] side:my-0 side:-translate-y-1/2 side:w-[min(45vw,112svh,720px)]">
        <Picture
          photo={photo}
          first
          sizes="(min-width: 40rem) and (min-aspect-ratio: 1/1) min(45vw, 112svh, 720px), min(90vw, 76svh)"
          className="size-full object-contain"
        />
      </figure>
    </section>
  )
}
