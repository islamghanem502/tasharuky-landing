import type { Hero as HeroContent } from '@/types/content'
import Underline from '@/components/brand/Underline'
import Button from '@/components/shared/Button'
import PhotoDeck from '@/components/shared/PhotoDeck'

type Props = { hero: HeroContent; donateHref: string }

// Hero in the dark shade: text beside the field photo deck
export default function Hero({ hero, donateHref }: Props) {
  return (
    <section id="top" className="relative isolate overflow-hidden bg-forest">
      {/* green light behind the words, deeper at the base */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(60%_70%_at_78%_30%,color-mix(in_oklab,var(--color-green)_30%,transparent),transparent_70%),linear-gradient(to_bottom,transparent_55%,var(--color-forest-deep))] ltr:bg-[radial-gradient(60%_70%_at_22%_30%,color-mix(in_oklab,var(--color-green)_30%,transparent),transparent_70%),linear-gradient(to_bottom,transparent_55%,var(--color-forest-deep))]"
      />
      <div className="wrap grid gap-y-10 pt-[calc(var(--nav-top)+var(--nav-h)+1.5rem)] pb-[calc(var(--card-lift)+2.5rem)] sm:gap-y-12 sm:pt-[calc(var(--nav-top)+var(--nav-h)+2.5rem)] lg:grid-cols-2 lg:gap-x-16 lg:pt-[calc(var(--nav-top)+var(--nav-h)+3rem)] lg:pb-[calc(var(--card-lift)+3rem)]">
        {/* words */}
        <div className="self-center">
          <p className="w-fit rounded-full bg-white/10 px-3.5 py-1 text-[13px] font-semibold text-green-light ring-1 ring-white/15 sm:text-sm">{hero.tag}</p>
          <h1 className="mt-4 leading-[1.2] font-bold text-white sm:mt-6">
            <span className="block text-[clamp(1.8rem,4.2vw,3.4rem)]">{hero.lead}</span>
            <span className="block text-[clamp(2.4rem,6.4vw,5.4rem)] en:text-[clamp(2.3rem,5.2vw,4.4rem)]">
              <Underline className="fill-orange">{hero.accent}</Underline>
            </span>
          </h1>
          <p className="mt-5 max-w-[30em] text-[15px] text-white/80 sm:mt-6 sm:text-[17px] lg:text-lg">{hero.text}</p>

          <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2.5 sm:mt-9 sm:gap-x-4">
            <Button href={donateHref}>{hero.donateLabel}</Button>
            <Button href={hero.secondary.href} variant="outline" arrow={false}>
              {hero.secondary.label}
            </Button>
          </div>
        </div>

        {/* photo deck on a brand block */}
        <div className="relative h-[340px] self-center sm:h-[500px] lg:h-[clamp(440px,calc(100svh-260px),560px)]">
          <div aria-hidden="true" className="absolute start-0 top-0 h-[58%] w-[64%] rounded-[28px] bg-green" />
          <PhotoDeck slides={hero.slides} className="absolute start-[5%] end-[9%] top-[9%] bottom-0 sm:start-[8%] sm:end-[12%] lg:start-[10%] lg:end-[8%]" />
        </div>
      </div>
    </section>
  )
}
