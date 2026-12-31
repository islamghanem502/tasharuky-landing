import Button from '@/components/shared/Button'
import { useLocale } from '@/i18n/locale'
import Lights from '@/pages/home/sections/parts/Lights'
import type { HeroContent } from '@/types/content'

type Props = { content: HeroContent }

// Entrance: the lines rise one after the other
const rise = (delay: number) => ({ animationDelay: `${delay}s` })
const enter = 'motion-safe:animate-rise'

// Hero: the title on one side, the giver and the child on the other. On phones the picture goes below the text.
export default function Hero({ content }: Props) {
  const { locale } = useLocale()
  const { lead, rest, text, primary, secondary, photo } = content

  return (
    <section
      id="top"
      className="relative isolate flex min-h-svh flex-col overflow-hidden bg-night text-white [--focus:var(--color-gold)] side:min-h-[min(100svh,940px)] side:flex-row side:items-center"
    >
      <div className="relative z-10 wrap pt-[calc(var(--nav-h)+36px)] en:pt-[calc(var(--nav-h)+56px)] side:pt-[calc(var(--nav-h)+12px)] en:side:pt-[calc(var(--nav-h)+72px)] side:pb-10">
        <div className="side:max-w-[47vw] xl:max-w-[640px]">
          <h1 className="font-bold">
            <span
              style={rise(0)}
              className={`${enter} block text-[clamp(4rem,min(10vw,17svh),8.5rem)] leading-[1.55] text-gold en:text-[clamp(3.5rem,min(7.4vw,14svh),6.25rem)] en:leading-none`}
            >
              {lead}
            </span>{' '}
            <span
              style={rise(0.12)}
              className={`${enter} block text-[clamp(1.75rem,min(4.4vw,7.6svh),3.75rem)] leading-[1.6] text-balance en:mt-3 en:max-w-[12em] en:leading-[1.1]`}
            >
              {rest}
            </span>
          </h1>
          <p style={rise(0.24)} className={`${enter} mt-5 max-w-[30em] text-base text-white/90 lg:text-lg/[1.85]`}>
            {text}
          </p>
          <div style={rise(0.36)} className={`${enter} mt-7 flex flex-wrap gap-2.5 sm:gap-3 lg:mt-8`}>
            <Button href={primary.href} variant="bright">
              {primary.label}
            </Button>
            <Button href={secondary.href} variant="ghost">
              {secondary.label}
            </Button>
          </div>
        </div>
      </div>

      {/* On phones the lights hang under the header. Beside the picture they start at the window, except on very short screens. */}
      <Lights className="absolute top-[calc(var(--nav-h)-14px)] left-[-235px] w-[300px] side:hidden" />

      {/* The file is transparent and holds its own shadows. Its wall has the colour of the page. */}
      <figure className="relative mx-auto mt-5 mb-2 aspect-[1/1.28] w-[min(88%,39svh)] min-w-[270px] side:absolute side:top-(--nav-h) side:bottom-0 side:mx-0 side:my-auto side:aspect-[1/1.2] side:max-h-[calc(100%-var(--nav-h)-12px)] side:w-[min(44vw,78svh,750px)] side:min-w-0 ltr:side:right-[4.5vw] rtl:side:left-[4.5vw]">
        <div className="absolute inset-0 mx-auto aspect-[1416/1821] h-full">
          <Lights mirror={locale === 'en'} className="absolute inset-0 hidden size-full [@media(min-height:30rem)]:side:block" />
          <img
            src={photo.src}
            srcSet={`${photo.small} 720w, ${photo.src} ${photo.width}w`}
            sizes="(min-width: 40rem) and (min-aspect-ratio: 1/1) min(44vw, 72svh), min(88vw, 39svh)"
            width={photo.width}
            height={photo.height}
            alt={photo.alt}
            fetchPriority="high"
            className="relative size-full"
          />
        </div>
      </figure>
    </section>
  )
}
