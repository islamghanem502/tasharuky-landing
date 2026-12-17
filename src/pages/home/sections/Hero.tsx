import type { Hero as HeroContent } from '@/types/content'
import Highlight from '@/components/brand/Highlight'
import Button from '@/components/shared/Button'
import Slider from './Slider'

type Props = { hero: HeroContent; donateHref: string }

// entrance: the words rise in turn
const rise = (delay: number) => ({ animationDelay: `${delay}s` })
const enter = 'motion-safe:animate-rise'
// on phones the two buttons share the width by their length, a little tighter; they wrap if they must
const tight = 'max-sm:gap-2.5 max-sm:ps-4'

// Hero: words beside a slider of field photos on a deep green card.
export default function Hero({ hero, donateHref }: Props) {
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
          <div style={rise(0.3)} className={`${enter} mt-6 flex flex-wrap gap-3 max-lg:*:grow lg:mt-[34px]`}>
            <Button href={donateHref} className={tight}>
              {hero.donateLabel}
            </Button>
            <Button href={hero.secondary.href} variant="outline" className={tight}>
              {hero.secondary.label}
            </Button>
          </div>
        </div>

        {/* field photos */}
        <div className="relative w-[min(100%,440px)] justify-self-center lg:w-[min(100%,500px)] lg:justify-self-end">
          <Slider slides={hero.slides} />
        </div>
      </div>
    </section>
  )
}
