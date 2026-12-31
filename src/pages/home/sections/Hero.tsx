import Button from '@/components/shared/Button'
import type { HeroContent } from '@/types/content'

type Props = { content: HeroContent }

// Entrance: the lines rise one after the other
const rise = (delay: number) => ({ animationDelay: `${delay}s` })
const enter = 'motion-safe:animate-rise'

// Hero: the title on one side, the giver and the child on the other. On phones the picture goes below the text.
export default function Hero({ content }: Props) {
  const { lead, rest, text, primary, secondary, photo } = content

  return (
    <section
      id="top"
      className="relative isolate flex min-h-svh flex-col overflow-hidden bg-blue text-white [--focus:var(--color-gold)] side:min-h-[min(100svh,940px)] side:flex-row side:items-center"
    >
      <div className="relative z-10 wrap pt-[calc(var(--nav-h)+36px)] side:pt-[calc(var(--nav-h)+12px)] side:pb-10">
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
              className={`${enter} block text-[clamp(1.75rem,min(4.4vw,7.6svh),3.75rem)] leading-[1.6] text-balance en:mt-3 en:leading-[1.1]`}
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

      {/* any shape of picture fits this space. The file is transparent and holds its own shadows. */}
      <img
        src={photo.src}
        srcSet={`${photo.small} 1000w, ${photo.src} ${photo.width}w`}
        sizes="(min-width: 40rem) and (min-aspect-ratio: 1/1) 46vw, 100vw"
        width={photo.width}
        height={photo.height}
        alt={photo.alt}
        fetchPriority="high"
        className="min-h-[66vw] w-full flex-1 basis-0 object-contain p-2 side:absolute side:top-(--nav-h) side:h-[calc(100%-var(--nav-h)-12px)] side:min-h-0 side:w-[46vw] side:p-0 rtl:side:left-[3vw] ltr:side:right-[3vw]"
      />
    </section>
  )
}
