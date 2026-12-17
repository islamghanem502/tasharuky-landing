import type { CSSProperties } from 'react'
import { Quotes } from '@phosphor-icons/react'
import type { Vision as VisionContent } from '@/types/content'
import { RainHand } from '@/components/brand/Illustrations'
import BrandIcon from '@/components/shared/BrandIcon'
import { useInView } from '@/hooks/useInView'
import { useLocale } from '@/i18n/locale'
import { cn } from '@/lib/utils'

type Props = { vision: VisionContent }

// Vision statement beside two field photos, then the four goals in a row
export default function Vision({ vision }: Props) {
  const { ref, seen } = useInView<HTMLOListElement>(0.3)
  const { t } = useLocale()

  return (
    <section id="vision" aria-labelledby="vision-title" className="sheet section-y overflow-hidden bg-stone">
      {/* rain on the Ghaith hand, rising from the bottom edge behind the first goals */}
      <RainHand className="pointer-events-none absolute start-[max(1rem,calc(50%-640px))] -bottom-2 -z-10 w-[200px] text-ink/15 sm:w-[240px]" />
      <div className="wrap">
        <div className="grid items-center gap-x-14 gap-y-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,480px)] xl:gap-x-20">
          <div>
            <h2 id="vision-title" className="eyebrow">
              {t.vision}
            </h2>
            {/* the statement as a quote: a big gold mark before it, a small one after it */}
            <p className="mt-4 text-[clamp(1.45rem,2.7vw,2.25rem)] leading-[1.6] font-extrabold text-balance text-ink en:leading-[1.35]">
              <Quotes aria-hidden="true" weight="fill" className="mb-1 block size-12 text-gold sm:size-14 rtl:-scale-x-100" />
              {vision.text}
              <Quotes aria-hidden="true" weight="fill" className="ms-2 inline size-[.8em] -translate-y-2 rotate-180 text-gold/70 rtl:-scale-x-100" />
            </p>
          </div>
          <Photos photos={vision.photos} />
        </div>

        <h3 className="mt-14 text-lg font-extrabold text-ink sm:mt-16 sm:text-xl">{vision.goalsTitle}</h3>
        <ol ref={ref} className="mt-4 grid gap-3 sm:mt-5 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
          {vision.goals.map((g, i) => (
            <li
              key={g.id}
              style={{ '--d': `${i * 0.1}s` } as CSSProperties}
              className={cn(
                'relative flex items-start gap-4 rounded-[22px] bg-white p-5 shadow-card transition-[opacity,translate] delay-(--d) duration-700 ease-soft sm:block sm:p-6',
                !seen && 'motion-safe:translate-y-4 motion-safe:opacity-0',
              )}
            >
              <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-green-pale text-green-ink sm:size-14">
                <BrandIcon name={g.icon} className="size-6 sm:size-7" />
              </span>
              <span
                aria-hidden="true"
                className="absolute end-5 top-5 text-[22px] leading-none font-bold text-transparent [-webkit-text-stroke:1.2px_var(--color-gold)] sm:end-6 sm:top-6 sm:text-[28px]"
              >
                {String(i + 1).padStart(2, '0')}
              </span>
              <div className="max-sm:pe-8">
                <h4 className="text-[17px] font-bold text-ink sm:mt-4 sm:text-lg">{g.title}</h4>
                <p className="mt-1 text-[13.5px] leading-relaxed text-muted sm:mt-1.5 sm:text-sm">{g.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

// A large rounded photo, and a small one in an arch over its corner with a gold arch line behind it.
// The arch is 3:4, so a vertical radius of 37.5% makes its top a half circle.
function Photos({ photos }: { photos: VisionContent['photos'] }) {
  const { ref, seen } = useInView<HTMLDivElement>(0.3)
  const enter = 'transition-[opacity,translate] ease-soft'
  const hidden = !seen && 'motion-safe:opacity-0'

  return (
    <div ref={ref} className="relative mx-auto aspect-[10/9] w-full max-w-[480px]">
      <div
        className={cn(
          'absolute start-0 top-0 h-[86%] w-[80%] overflow-hidden rounded-[28px] bg-line shadow-lift duration-1000',
          enter,
          hidden,
          !seen && 'motion-safe:translate-y-6',
        )}
      >
        <img
          src={photos.main.src}
          srcSet={`${photos.main.src.replace(/\.webp$/, '-800.webp')} 800w, ${photos.main.src} 1600w`}
          sizes="(min-width: 1024px) 384px, 80vw"
          alt={photos.main.alt}
          loading="lazy"
          className="size-full object-cover"
        />
      </div>

      <span
        aria-hidden="true"
        className={cn(
          'absolute end-0 bottom-0 aspect-[3/4] w-[38%] -translate-y-4 rounded-[50%_50%_0_0/37.5%_37.5%_0_0] border-2 border-gold/80 delay-500 duration-1000 ltr:translate-x-4 rtl:-translate-x-4',
          'transition-opacity ease-soft',
          hidden,
        )}
      />
      <div
        className={cn(
          'absolute end-0 bottom-0 aspect-[3/4] w-[38%] overflow-hidden rounded-[50%_50%_22px_22px/37.5%_37.5%_22px_22px] border-[6px] border-white bg-line shadow-lift delay-300 duration-1000',
          enter,
          hidden,
          !seen && 'motion-safe:translate-y-10',
        )}
      >
        <img src={photos.arch.src} alt={photos.arch.alt} loading="lazy" className="size-full object-cover" />
      </div>
    </div>
  )
}
