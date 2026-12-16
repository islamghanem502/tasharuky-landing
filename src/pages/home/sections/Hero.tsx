import { Drop } from '@phosphor-icons/react'
import type { Hero as HeroContent } from '@/types/content'
import Button from '@/components/shared/Button'
import HeroSlider from './HeroSlider'

type Props = { hero: HeroContent; donateHref: string }

// Hero in the dark green: words beside a field photo slider.
// Extra space at the bottom, where the figures panel overlaps it.
export default function Hero({ hero, donateHref }: Props) {
  return (
    <section id="top" aria-labelledby="hero-title" className="relative isolate overflow-hidden bg-forest pb-24 sm:pb-28 [&_:focus-visible]:outline-white">
      {/* field photo in gray under an even green shade */}
      <img
        src={hero.backdrop}
        srcSet={`${hero.backdrop.replace(/\.webp$/, '-800.webp')} 800w, ${hero.backdrop} 1280w`}
        sizes="100vw"
        alt=""
        width={1280}
        height={720}
        fetchPriority="high"
        className="absolute inset-0 -z-20 size-full object-cover"
      />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-forest/90" />

      <div className="wrap grid items-center gap-x-14 gap-y-10 pt-[calc(var(--nav-h)+2rem)] sm:pt-[calc(var(--nav-h)+3rem)] lg:min-h-[min(100svh,860px)] lg:grid-cols-[minmax(0,1fr)_420px] lg:pt-[calc(var(--nav-h)+2.5rem)] xl:grid-cols-[minmax(0,1fr)_460px] xl:gap-x-24">
        {/* words */}
        <div>
          <p className="flex items-center gap-3 text-green-light">
            <Drop aria-hidden="true" weight="light" className="size-6 shrink-0 sm:size-7" />
            <span aria-hidden="true" className="h-6 w-px bg-white/25" />
            <span className="text-[15px] font-semibold sm:text-[17px] lg:text-lg">{hero.tag}</span>
          </p>

          <h1
            id="hero-title"
            className="mt-4 text-[clamp(2.15rem,5.6vw,4rem)] leading-[1.3] font-bold text-white sm:mt-5 lg:text-[clamp(2.5rem,4.2vw,4rem)] en:text-[clamp(1.9rem,5.4vw,3.75rem)] en:leading-[1.12] lg:en:text-[clamp(2.3rem,3.9vw,3.75rem)]"
          >
            {hero.lead}
            <span className="block text-green-light">{hero.accent}</span>
          </h1>

          <p className="mt-4 max-w-[31em] text-[15px] text-white/80 sm:mt-6 sm:text-[17px] lg:text-lg">{hero.text}</p>

          <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-4 sm:mt-9 lg:mt-10">
            <Button href={donateHref}>{hero.donateLabel}</Button>
            <a
              href={hero.secondary.href}
              className="text-[15px] font-semibold text-white underline decoration-white/35 decoration-[1.5px] underline-offset-[10px] transition-colors duration-300 hover:decoration-green-light sm:text-[17px]"
            >
              {hero.secondary.label}
            </a>
          </div>
        </div>

        <HeroSlider slides={hero.slides} />
      </div>
    </section>
  )
}
