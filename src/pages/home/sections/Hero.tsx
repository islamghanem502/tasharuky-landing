import { Drop, HandHeart } from '@phosphor-icons/react'
import type { Hero as HeroContent } from '@/types/content'
import DrawnHeart from '@/components/brand/DrawnHeart'
import { splash } from '@/components/brand/paint'
import Button from '@/components/shared/Button'
import HeroPhotos from './HeroPhotos'

type Props = { hero: HeroContent; donateHref: string }

// Hero in the dark green: words beside field photos in a paint frame.
// The frame's paper stand runs into the white section below.
export default function Hero({ hero, donateHref }: Props) {
  return (
    <section id="top" aria-labelledby="hero-title" className="relative isolate overflow-hidden bg-forest [&_:focus-visible]:outline-orange">
      {/* faded field photo behind it all: small, gray and soft, it is barely seen */}
      <img
        src={hero.backdrop}
        alt=""
        width={720}
        height={405}
        fetchPriority="low"
        className="absolute inset-0 -z-20 size-full object-cover opacity-[.11] mix-blend-luminosity"
      />
      {/* shade: deep behind the words and under the header, a green glow behind the photos */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(to_bottom,color-mix(in_oklab,var(--color-forest)_80%,transparent),transparent_28%),linear-gradient(to_left,var(--color-forest)_8%,color-mix(in_oklab,var(--color-forest)_55%,transparent)_52%,transparent_80%),radial-gradient(42%_58%_at_24%_62%,color-mix(in_oklab,var(--color-green)_22%,transparent),transparent_72%)] ltr:bg-[linear-gradient(to_bottom,color-mix(in_oklab,var(--color-forest)_80%,transparent),transparent_28%),linear-gradient(to_right,var(--color-forest)_8%,color-mix(in_oklab,var(--color-forest)_55%,transparent)_52%,transparent_80%),radial-gradient(42%_58%_at_76%_62%,color-mix(in_oklab,var(--color-green)_22%,transparent),transparent_72%)]"
      />

      <div className="wrap grid pt-[calc(var(--nav-h)+1.75rem)] sm:pt-[calc(var(--nav-h)+2.5rem)] lg:min-h-[min(100svh,880px)] lg:grid-cols-[minmax(0,1fr)_440px] lg:gap-x-10 lg:pt-(--nav-h) xl:grid-cols-[minmax(0,1fr)_530px]">
        {/* words */}
        <div className="relative z-10 self-center pb-9 sm:pb-12 lg:pb-14">
          <p className="flex items-center gap-3 text-orange">
            <Drop aria-hidden="true" weight="light" className="size-7 shrink-0 sm:size-8" />
            <span aria-hidden="true" className="h-7 w-px bg-white/25" />
            <span className="font-ruqaa text-[23px] leading-none font-bold sm:text-[28px] lg:text-[30px] en:font-hand en:text-[23px] sm:en:text-[30px] lg:en:text-[32px]">
              {hero.tag}
            </span>
          </p>

          <h1
            id="hero-title"
            className="mt-4 text-[clamp(2.15rem,5.6vw,4.25rem)] leading-[1.3] font-bold text-white sm:mt-5 lg:text-[clamp(2.5rem,4.4vw,4.25rem)] en:text-[clamp(1.9rem,5.4vw,3.9rem)] en:leading-[1.12] lg:en:text-[clamp(2.3rem,4vw,3.9rem)]"
          >
            {hero.lead} <DrawnHeart className="-ms-2 h-[0.58em] -rotate-12 align-[0.4em] ltr:rotate-12" />
            <span className="block text-green-light">{hero.accent}</span>
          </h1>

          <p className="mt-4 max-w-[31em] text-[15px] text-white/80 sm:mt-6 sm:text-[17px] lg:text-lg">{hero.text}</p>

          <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-4 sm:mt-9 lg:mt-10">
            <Button href={donateHref}>{hero.donateLabel}</Button>
            <a
              href={hero.secondary.href}
              className="text-[15px] font-semibold text-white underline decoration-white/35 decoration-[1.5px] underline-offset-[10px] transition-colors duration-300 hover:decoration-orange sm:text-[17px]"
            >
              {hero.secondary.label}
            </a>
          </div>
        </div>

        {/* photos, with the splash peeking from behind the paper */}
        <div className="relative mx-auto w-full max-w-[380px] self-end sm:max-w-[440px] lg:max-w-none">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -start-[34%] bottom-0 w-[64%] origin-bottom motion-safe:animate-splat lg:-start-[36%] lg:w-[78%]"
          >
            {/* the tall side faces the words */}
            <svg viewBox="0 0 420 240" className="block w-full fill-orange rtl:-scale-x-100">
              <path d={splash} />
            </svg>
            <HandHeart weight="light" className="absolute start-[28%] bottom-[8%] size-[24%] -rotate-6 text-white max-sm:hidden" />
          </div>
          <HeroPhotos slides={hero.slides} className="relative z-10" />
        </div>
      </div>
    </section>
  )
}
