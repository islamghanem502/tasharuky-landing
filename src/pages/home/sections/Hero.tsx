import type { Hero as HeroContent } from '@/types/content'
import Highlight from '@/components/brand/Highlight'
import Button from '@/components/shared/Button'
import { usePaths } from '@/hooks/usePaths'
import Slider from './Slider'

type Props = { hero: HeroContent; donateHref: string }

// entrance: the words rise in turn
const rise = (delay: number) => ({ animationDelay: `${delay}s` })
const enter = 'motion-safe:animate-rise'
// on phones the two buttons share the width by their length, a little tighter; they wrap if they must
const tight = 'max-sm:gap-2.5 max-sm:ps-4'

// Hero in the dark green: a grey field photo under an even green shade, words beside the photo slider.
// The next section is laid over its foot as a sheet.
export default function Hero({ hero, donateHref }: Props) {
  const paths = usePaths()
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden bg-forest pt-[calc(var(--nav-top)+var(--nav-h)+32px)] pb-[calc(48px+var(--sheet-r))] [--eyebrow:rgb(255_255_255/0.85)] [--text:rgb(255_255_255/0.78)] lg:pt-[calc(var(--nav-top)+var(--nav-h)+48px)] lg:pb-[calc(64px+var(--sheet-r))] [&_:focus-visible]:outline-gold"
    >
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

      <div className="wrap grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-14">
        {/* words */}
        <div>
          <p style={rise(0)} className={`${enter} eyebrow`}>
            {hero.tag}
          </p>
          <h1
            id="hero-title"
            style={rise(0.1)}
            className={`${enter} mt-3.5 text-[34px] leading-[1.3] font-extrabold text-balance text-white lg:text-[52px] en:leading-[1.15]`}
          >
            {hero.lead} <Highlight className="fill-green/70 stroke-green/70">{hero.accent}</Highlight>
          </h1>
          <p style={rise(0.2)} className={`${enter} section-text mt-[18px] max-w-[30em]`}>
            {hero.text}
          </p>
          <div style={rise(0.3)} className={`${enter} mt-7 flex flex-wrap gap-3 max-lg:*:grow lg:mt-9`}>
            <Button href={paths.link(donateHref)} variant="gold" className={tight}>
              {hero.donateLabel}
            </Button>
            <Button href={hero.secondary.href} variant="ghost" className={tight}>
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
