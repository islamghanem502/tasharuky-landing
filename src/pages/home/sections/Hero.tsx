import type { Hero as HeroContent } from '@/types/content'
import GroundArt from '@/components/brand/GroundArt'
import DonateButton from '@/components/shared/DonateButton'

type Props = { hero: HeroContent; donateHref: string }

// Split hero: words on dark green with drawings growing from the ground, field photo on the other half.
export default function Hero({ hero, donateHref }: Props) {
  return (
    <section className="grid bg-forest text-cream lg:min-h-[calc(100svh-7.75rem)] lg:grid-cols-[1.08fr_1fr]">
      {/* words */}
      <div className="relative isolate flex flex-col overflow-hidden ps-(--gutter) pe-(--gutter) pt-10 pb-56 sm:pb-72 lg:ps-[max(var(--gutter),calc((100vw-1280px)/2))] lg:pe-16 lg:pt-20 lg:pb-80">
        <h1 className="font-display text-[clamp(3rem,6.4vw,5.6rem)] leading-[1.15] font-bold">
          {hero.lead}
          <span className="block text-leaf">{hero.accent}</span>
        </h1>
        <p className="mt-6 max-w-[30em] text-[17px] text-cream/80 lg:text-lg">{hero.text}</p>

        <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
          <DonateButton href={donateHref}>{hero.donateLabel}</DonateButton>
          <a
            href={hero.track.href}
            className="border-b-[1.5px] border-cream/45 pb-0.5 font-medium transition-colors hover:border-cream"
          >
            {hero.track.label}
          </a>
        </div>

        <GroundArt className="absolute inset-x-0 bottom-0 -z-10 h-60 w-full text-[#a9d996]/50 sm:h-72 lg:h-80" />
      </div>

      {/* photo: full bleed to the screen edge */}
      <div className="relative h-80 sm:h-[26rem] lg:h-auto">
        <img
          src={hero.image.src}
          alt={hero.image.alt}
          width={1600}
          height={900}
          fetchPriority="high"
          className="absolute inset-0 size-full object-cover object-[50%_40%]"
        />
      </div>
    </section>
  )
}
