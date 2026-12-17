import type { Hero as HeroContent } from '@/types/content'
import Highlight from '@/components/brand/Highlight'
import Underline from '@/components/brand/Underline'
import Button from '@/components/shared/Button'
import { useLocale } from '@/i18n/locale'
import { plus } from '@/lib/format'
import Slider from './Slider'

type Props = { hero: HeroContent; donateHref: string }

// entrance: the words rise in turn
const rise = (delay: number) => ({ animationDelay: `${delay}s` })
const enter = 'motion-safe:animate-rise'

// Hero: words beside field photos in tilted capsules on a deep green panel,
// with a hand-drawn note of the contributors and an arrow to the photos.
export default function Hero({ hero, donateHref }: Props) {
  const { dir } = useLocale()

  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative isolate overflow-x-clip pt-[calc(var(--nav-top)+var(--nav-h)+24px)] pb-[calc(16px+var(--sheet-r))] lg:pt-[calc(var(--nav-top)+var(--nav-h)+28px)] lg:pb-[calc(24px+var(--sheet-r))]"
    >
      <div className="wrap grid grid-cols-1 items-center gap-9 lg:grid-cols-[1.1fr_1fr] lg:gap-14">
        {/* words */}
        <div>
          <p style={rise(0)} className={`${enter} eyebrow`}>
            {hero.tag}
          </p>
          <h1
            id="hero-title"
            style={rise(0.1)}
            className={`${enter} mt-3.5 text-[34px] leading-[1.3] font-extrabold text-balance text-ink lg:text-[50px] en:leading-[1.15]`}
          >
            {hero.lead} <Highlight>{hero.accent}</Highlight>
          </h1>
          <p style={rise(0.2)} className={`${enter} section-text mt-[18px] max-w-[30em]`}>
            {hero.text}
          </p>
          <div style={rise(0.3)} className={`${enter} mt-6 flex flex-wrap gap-3 max-lg:*:flex-1 lg:mt-[34px]`}>
            <Button href={donateHref}>{hero.donateLabel}</Button>
            <Button href={hero.secondary.href} variant="outline">
              {hero.secondary.label}
            </Button>
          </div>
        </div>

        {/* photos, with a hand-drawn note of the contributors pointing at them */}
        <div className="relative w-[min(100%,440px)] justify-self-center pt-16 sm:pt-[72px] lg:w-[min(100%,480px)] lg:justify-self-end">
          <Slider slides={hero.slides} />
          <p style={rise(0.6)} className={`${enter} absolute end-0 top-0 z-20 grid justify-items-end gap-0.5 text-end`}>
            <Underline className="fill-gold">
              <b className="text-[24px] leading-[1.1] font-extrabold text-ink tabular-nums sm:text-[30px]">{plus(hero.supporters.value, dir)}</b>
            </Underline>
            <span className="mt-1 text-[13px] leading-normal font-semibold whitespace-nowrap text-muted sm:text-sm">{hero.supporters.label}</span>
            <svg
              aria-hidden="true"
              viewBox="0 0 56 56"
              className="absolute end-full top-[40%] me-1 size-12 max-sm:hidden overflow-visible fill-none stroke-ink stroke-2 [stroke-linecap:round] [stroke-linejoin:round] sm:size-14 ltr:-scale-x-100"
            >
              {['M6 8C26 6 42 18 46 44', 'M46 44l-9-5M46 44l2-10'].map((d, i) => (
                <path key={d} d={d} pathLength={1} strokeDasharray={1} style={{ animationDelay: `${1.3 + i * 0.65}s` }} className="motion-safe:animate-arrow" />
              ))}
            </svg>
          </p>
        </div>
      </div>
    </section>
  )
}
