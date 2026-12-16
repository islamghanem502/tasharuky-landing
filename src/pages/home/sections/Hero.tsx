import { Drop } from '@phosphor-icons/react'
import type { Hero as HeroContent } from '@/types/content'
import Button from '@/components/shared/Button'
import HeroSlider from './HeroSlider'

type Props = { hero: HeroContent; donateHref: string }

// Hero: field photos edge to edge, the words over them on the start side (at the bottom on phones).
// --overlap is the room left at the bottom for the figures panel that rises over it.
export default function Hero({ hero, donateHref }: Props) {
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative bg-forest-deep text-white [--overlap:4rem] sm:[--overlap:5rem] [&_:focus-visible]:outline-white"
    >
      <HeroSlider slides={hero.slides}>
        <div className="wrap relative z-10 flex min-h-[min(100svh,820px)] flex-col justify-end pt-[calc(var(--nav-h)+2rem)] pb-[calc(var(--overlap)+6.5rem)] lg:min-h-[min(100svh,880px)] lg:justify-center lg:pb-[calc(var(--overlap)+2rem)]">
          <div className="max-w-[640px] en:max-w-[600px]">
            <p className="flex items-center gap-3 text-green-light">
              <Drop aria-hidden="true" weight="light" className="size-6 shrink-0 sm:size-7" />
              <span aria-hidden="true" className="h-6 w-px bg-white/30" />
              <span className="text-[15px] font-semibold sm:text-[17px] lg:text-lg">{hero.tag}</span>
            </p>

            <h1
              id="hero-title"
              className="mt-4 text-[clamp(2.15rem,6vw,4.25rem)] leading-[1.3] font-bold text-white sm:mt-5 en:text-[clamp(1.9rem,5.6vw,4rem)] en:leading-[1.12]"
            >
              {hero.lead}
              <span className="block text-green-light">{hero.accent}</span>
            </h1>

            <p className="mt-4 max-w-[31em] text-[15px] text-white/85 sm:mt-6 sm:text-[17px] lg:text-lg">{hero.text}</p>

            <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-4 sm:mt-9 lg:mt-10">
              <Button href={donateHref}>{hero.donateLabel}</Button>
              <a
                href={hero.secondary.href}
                className="text-[15px] font-semibold text-white underline decoration-white/40 decoration-[1.5px] underline-offset-[10px] transition-colors duration-300 hover:decoration-green-light sm:text-[17px]"
              >
                {hero.secondary.label}
              </a>
            </div>
          </div>
        </div>
      </HeroSlider>
    </section>
  )
}
