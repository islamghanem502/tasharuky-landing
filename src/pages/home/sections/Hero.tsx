import type { Hero as HeroContent } from '@/types/content'
import Highlight from '@/components/brand/Highlight'
import Underline from '@/components/brand/Underline'
import Button from '@/components/shared/Button'
import { useLocale } from '@/i18n/locale'
import { plus } from '@/lib/format'
import Orbit from './Orbit'

type Props = { hero: HeroContent; donateHref: string }

// entrance: the words rise in turn
const rise = (delay: number) => ({ animationDelay: `${delay}s` })
const enter = 'motion-safe:animate-rise'

// Hero on white: words beside field photos orbiting a pale green disc,
// with a hand-drawn note of the contributors and an arrow to the photos.
export default function Hero({ hero, donateHref }: Props) {
  const { dir } = useLocale()

  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative isolate bg-white pt-[calc(var(--nav-top)+var(--nav-h)+28px)] pb-[84px] lg:pt-[calc(var(--nav-top)+var(--nav-h)+48px)] lg:pb-24"
    >
      <div className="wrap grid grid-cols-1 items-center gap-9 lg:grid-cols-[1.1fr_1fr] lg:gap-14">
        {/* words */}
        <div>
          <p
            style={rise(0)}
            className={`${enter} flex items-center gap-3 text-base font-bold text-green-ink before:h-0.5 before:w-7 before:shrink-0 before:rounded-sm before:bg-orange`}
          >
            {hero.tag}
          </p>
          <h1
            id="hero-title"
            style={rise(0.1)}
            className={`${enter} mt-3.5 text-[34px] leading-[1.3] font-extrabold text-balance text-forest lg:text-[50px] en:leading-[1.15]`}
          >
            {hero.lead} <Highlight>{hero.accent}</Highlight>
          </h1>
          <p style={rise(0.2)} className={`${enter} mt-[18px] max-w-[30em] text-base text-muted lg:text-lg`}>
            {hero.text}
          </p>
          <div style={rise(0.3)} className={`${enter} mt-6 flex flex-wrap gap-3 max-lg:*:flex-1 lg:mt-[34px]`}>
            <Button href={donateHref}>{hero.donateLabel}</Button>
            <Button href={hero.secondary.href} variant="outline">
              {hero.secondary.label}
            </Button>
          </div>
        </div>

        {/* photos */}
        <div className="relative w-[min(100%,420px)] justify-self-center lg:w-[min(100%,440px)] lg:justify-self-end">
          <div className="motion-safe:animate-pop">
            <Orbit slides={hero.slides} />
          </div>

          {/* hand-drawn note: contributors count with an arrow up to the photos */}
          <p style={rise(0.6)} className={`${enter} absolute start-0 top-[calc(100%+4px)] z-[2] grid justify-items-start gap-1.5`}>
            <svg
              aria-hidden="true"
              viewBox="0 0 56 56"
              className="absolute start-0 bottom-full size-14 overflow-visible fill-none stroke-forest stroke-2 [stroke-linecap:round] [stroke-linejoin:round] ltr:-scale-x-100"
            >
              {['M48 54C48 33 35 18 12 12', 'M12 12l10-1M12 12l6 8'].map((d, i) => (
                <path key={d} d={d} pathLength={1} strokeDasharray={1} style={{ animationDelay: `${1.3 + i * 0.65}s` }} className="motion-safe:animate-arrow" />
              ))}
            </svg>
            <Underline className="fill-green">
              <b className="text-[28px] leading-[1.1] font-extrabold text-forest tabular-nums lg:text-[34px]">{plus(hero.supporters.value, dir)}</b>
            </Underline>
            <span className="text-sm leading-normal font-semibold whitespace-nowrap text-muted">{hero.supporters.label}</span>
          </p>
        </div>
      </div>
    </section>
  )
}
