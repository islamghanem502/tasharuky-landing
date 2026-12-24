import type { Hero as HeroContent, SiteContent } from '@/types/content'
import Button from '@/components/shared/Button'
import { usePaths } from '@/hooks/usePaths'
import Imprint from './Imprint'

type Props = { hero: HeroContent; slogan: SiteContent['slogan'] }

// entrance: the words rise in turn
const rise = (delay: number) => ({ animationDelay: `${delay}s` })
const enter = 'motion-safe:animate-rise'

// Hero, like the cover of the guide: crimson, the slogan, and the large print growing out of the corner
export default function Hero({ hero, slogan }: Props) {
  const paths = usePaths()

  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden bg-crimson text-ivory [--focus:var(--color-gold)] lg:flex lg:min-h-[min(100svh,940px)] lg:items-center"
    >
      <div className="pointer-events-none relative z-10 wrap pt-[calc(var(--nav-h)+36px)] lg:pt-[calc(var(--nav-h)+16px)] lg:pb-(--nav-h) [&_a]:pointer-events-auto">
        <div className="lg:max-w-[640px]">
          <h1 id="hero-title" className="font-bold">
            <span style={rise(0)} className={`${enter} block text-[clamp(4rem,10vw,8.5rem)] leading-[1.55] text-gold en:leading-none`}>
              {slogan.lead}
            </span>{' '}
            <span style={rise(0.12)} className={`${enter} block text-[clamp(1.75rem,4.4vw,3.75rem)] leading-[1.6] text-balance en:mt-3 en:leading-[1.1]`}>
              {slogan.rest}
            </span>
          </h1>
          <p style={rise(0.24)} className={`${enter} mt-5 max-w-[30em] text-base text-ivory/90 sm:text-lg/[1.85]`}>
            {hero.text}
          </p>
          <div style={rise(0.36)} className={`${enter} mt-7 flex flex-wrap gap-2.5 sm:gap-3 lg:mt-8`}>
            <Button href={paths.link(hero.primary.href)}>{hero.primary.label}</Button>
            <Button href={paths.link(hero.secondary.href)} variant="ghost">
              {hero.secondary.label}
            </Button>
          </div>
        </div>
      </div>

      <Imprint photos={hero.photos} press={hero.press} />
    </section>
  )
}
