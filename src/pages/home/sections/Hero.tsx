import type { ComponentType } from 'react'
import type { Hero as HeroContent, HeroPhoto, SiteContent } from '@/types/content'
import Button from '@/components/shared/Button'
import { usePaths } from '@/hooks/usePaths'

// The moving picture beside the words. It runs by itself: nothing to press.
export type HeroArt = ComponentType<{ photos: HeroPhoto[] }>

type Props = { hero: HeroContent; slogan: SiteContent['slogan']; art: HeroArt }

// entrance: the words rise in turn
const rise = (delay: number) => ({ animationDelay: `${delay}s` })
const enter = 'motion-safe:animate-rise'

// Hero: the slogan on plain crimson, and people beside it
export default function Hero({ hero, slogan, art: Art }: Props) {
  const paths = usePaths()

  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden bg-crimson text-ivory [--focus:var(--color-gold)] flex min-h-svh flex-col side:min-h-[min(100svh,940px)] side:flex-row side:items-center"
    >
      <div className="pointer-events-none relative z-10 wrap mb-auto pt-[calc(var(--nav-h)+36px)] side:mb-0 side:pt-[calc(var(--nav-h)+12px)] side:pb-10 [&_a]:pointer-events-auto">
        <div className="side:max-w-[47vw] xl:max-w-[640px]">
          <h1 id="hero-title" className="font-bold">
            <span style={rise(0)} className={`${enter} block text-[clamp(4rem,min(10vw,17svh),8.5rem)] leading-[1.55] text-gold en:leading-none`}>
              {slogan.lead}
            </span>{' '}
            <span
              style={rise(0.12)}
              className={`${enter} block text-[clamp(1.75rem,min(4.4vw,7.6svh),3.75rem)] leading-[1.6] text-balance en:mt-3 en:leading-[1.1]`}
            >
              {slogan.rest}
            </span>
          </h1>
          <p style={rise(0.24)} className={`${enter} mt-5 max-w-[30em] text-base text-ivory/90 lg:text-lg/[1.85]`}>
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

      <Art photos={hero.photos} />
    </section>
  )
}
