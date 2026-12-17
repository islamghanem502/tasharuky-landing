import { Drop, HandHeart } from '@phosphor-icons/react'
import type { Hero as HeroContent } from '@/types/content'
import Birds from '@/components/brand/Birds'
import DrawnHeart from '@/components/brand/DrawnHeart'
import Button from '@/components/shared/Button'
import HeroPhotos from './HeroPhotos'
import SliderArch from './sliders/SliderArch'
import SliderDeck from './sliders/SliderDeck'
import SliderPanels from './sliders/SliderPanels'

// preview: ?slider=1|2|3
const sliders = { '1': SliderDeck, '2': SliderPanels, '3': SliderArch } as const
const pick = new URLSearchParams(window.location.search).get('slider') as keyof typeof sliders | null
const Slider = pick ? sliders[pick] : undefined

type Props = { hero: HeroContent; donateHref: string }

// Hero on white: words beside field photos in a round frame on a pale green stand.
// Green stays the identity: the tag, the accent line and the button.
export default function Hero({ hero, donateHref }: Props) {
  return (
    <section id="top" aria-labelledby="hero-title" className="relative isolate overflow-hidden bg-white">
      <div className="wrap grid pt-[calc(var(--nav-h)+2rem)] sm:pt-[calc(var(--nav-h)+3rem)] lg:min-h-[min(100svh,860px)] lg:grid-cols-[minmax(0,1fr)_400px] lg:gap-x-14 lg:pt-(--nav-h) xl:grid-cols-[minmax(0,1fr)_480px] xl:gap-x-24">
        {/* words */}
        <div className="relative z-10 self-center pb-10 sm:pb-14 lg:pb-16">
          <p className="flex items-center gap-3 text-green-ink">
            <Drop aria-hidden="true" weight="light" className="size-6 shrink-0 sm:size-7" />
            <span aria-hidden="true" className="h-6 w-px bg-forest/15" />
            <span className="text-[15px] font-semibold sm:text-[17px] lg:text-lg">{hero.tag}</span>
          </p>

          <h1
            id="hero-title"
            className="mt-4 text-[clamp(2.15rem,5.6vw,4rem)] leading-[1.3] font-bold text-forest sm:mt-5 lg:text-[clamp(2.5rem,4.2vw,4rem)] en:text-[clamp(1.9rem,5.4vw,3.75rem)] en:leading-[1.12] lg:en:text-[clamp(2.3rem,3.9vw,3.75rem)]"
          >
            {hero.lead} <DrawnHeart className="-ms-2 h-[0.58em] -rotate-12 align-[0.4em] ltr:rotate-12" />
            <span className="block">
              {/* a light green marker under the words */}
              <span className="bg-[linear-gradient(transparent_62%,color-mix(in_oklab,var(--color-green-light)_55%,transparent)_62%,color-mix(in_oklab,var(--color-green-light)_55%,transparent)_92%,transparent_92%)] box-decoration-clone text-green-ink">
                {hero.accent}
              </span>
            </span>
          </h1>

          <p className="mt-4 max-w-[31em] text-[15px] text-muted sm:mt-6 sm:text-[17px] lg:text-lg">{hero.text}</p>

          <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-4 sm:mt-9 lg:mt-10">
            <Button href={donateHref}>{hero.donateLabel}</Button>
            <a
              href={hero.secondary.href}
              className="text-[15px] font-semibold text-forest underline decoration-forest/25 decoration-[1.5px] underline-offset-[10px] transition-colors duration-300 hover:text-green-ink hover:decoration-green sm:text-[17px]"
            >
              {hero.secondary.label}
            </a>
          </div>
        </div>

        {Slider ? (
          <div className="relative mx-auto w-full max-w-[340px] self-center pb-12 sm:max-w-[420px] lg:max-w-none lg:py-16">
            <Slider slides={hero.slides} />
          </div>
        ) : (
          <>
            {/* photos; a pale green half circle on the section's bottom edge, on the words' side; birds over the frame */}
            <div className="relative mx-auto w-full max-w-[340px] self-end sm:max-w-[440px] lg:max-w-none">
              <Birds className="absolute -end-[4%] -top-[9%] w-[32%] text-forest/25" />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -start-[30%] top-full aspect-square w-[58%] -translate-y-1/2 motion-safe:animate-sunrise"
              >
                <span className="absolute inset-0 rounded-full bg-linear-to-b from-green-pale from-30% to-white to-50%" />
                <HandHeart weight="light" className="absolute start-[28%] top-[12%] size-[30%] -rotate-6 text-green max-sm:hidden" />
              </div>
              <HeroPhotos slides={hero.slides} className="relative z-10" />
            </div>
          </>
        )}
      </div>
    </section>
  )
}
