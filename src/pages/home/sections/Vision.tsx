import type { CSSProperties } from 'react'
import { Quotes } from '@phosphor-icons/react'
import type { Vision as VisionContent } from '@/types/content'
import { RainHand } from '@/components/brand/Illustrations'
import BrandIcon from '@/components/shared/BrandIcon'
import { useInView } from '@/hooks/useInView'
import { useLocale } from '@/i18n/locale'
import { cn } from '@/lib/utils'

type Props = { vision: VisionContent }

// Vision: the collage on the start side (the other sections put their picture at the end), the statement
// beside it, then the four goals in a row
export default function Vision({ vision }: Props) {
  const { ref, seen } = useInView<HTMLOListElement>(0.3)
  const { t } = useLocale()

  return (
    <section id="vision" aria-labelledby="vision-title" className="sheet section-y overflow-hidden bg-stone">
      {/* rain on the Ghaith hand, rising from the bottom edge behind the last goal, across from the collage */}
      <RainHand className="pointer-events-none absolute end-[max(1rem,calc(50%-640px))] -bottom-2 -z-10 w-[200px] text-ink/15 sm:w-[240px]" />
      <div className="wrap">
        <div className="grid items-center gap-x-14 gap-y-10 lg:grid-cols-[minmax(0,480px)_minmax(0,1fr)] xl:gap-x-20">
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
          <Collage image={vision.collage} />
        </div>

        <h3 className="mt-14 text-lg font-extrabold text-ink sm:mt-16 sm:text-xl">{vision.goalsTitle}</h3>
        <ol ref={ref} className="mt-4 grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
          {vision.goals.map((g, i) => (
            <li
              key={g.id}
              style={{ '--d': `${i * 0.1}s` } as CSSProperties}
              className={cn(
                'relative flex items-start gap-3.5 rounded-[18px] bg-white p-4 shadow-card transition-[opacity,translate] delay-(--d) duration-700 ease-soft sm:block sm:p-5',
                !seen && 'motion-safe:translate-y-4 motion-safe:opacity-0',
              )}
            >
              <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-green-pale text-green-ink sm:size-11">
                <BrandIcon name={g.icon} className="size-5 sm:size-[22px]" />
              </span>
              <span
                aria-hidden="true"
                className="absolute end-4 top-4 text-[18px] leading-none font-bold text-transparent [-webkit-text-stroke:1px_var(--color-gold)] sm:end-5 sm:top-5 sm:text-[22px]"
              >
                {String(i + 1).padStart(2, '0')}
              </span>
              <div className="max-sm:pe-8">
                <h4 className="text-base font-bold text-ink sm:mt-3">{g.title}</h4>
                <p className="mt-1 text-[13px] leading-relaxed text-muted">{g.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

// A collage of field photos. Its background is the section's stone colour, so it needs no frame.
// A soft shadow on the ground under the rubble sets it into the page. Once in view it rises in.
function Collage({ image }: { image: VisionContent['collage'] }) {
  const { ref, seen } = useInView<HTMLDivElement>(0.3)

  return (
    <div
      ref={ref}
      className={cn(
        'relative isolate mx-auto w-full max-w-[480px] lg:order-first transition-[opacity,translate] duration-1000 ease-soft',
        !seen && 'motion-safe:translate-y-6 motion-safe:opacity-0',
      )}
    >
      <img
        src={image.src}
        srcSet={`${image.src.replace(/\.webp$/, '-700.webp')} 700w, ${image.src} 1254w`}
        sizes="(min-width: 1024px) 480px, 90vw"
        alt={image.alt}
        width={1254}
        height={1254}
        loading="lazy"
        className="w-full"
      />
      {/* ground shadows under the rubble, darkening the page colour: a wide soft one, a tight one at the base */}
      <span
        aria-hidden="true"
        className="absolute inset-x-[3%] bottom-[-6%] h-[14%] bg-[radial-gradient(closest-side,rgb(70_60_45/0.32),rgb(70_60_45/0.1)_65%,transparent)] mix-blend-multiply"
      />
      <span
        aria-hidden="true"
        className="absolute inset-x-[12%] bottom-[-1%] h-[5%] bg-[radial-gradient(closest-side,rgb(40_34_26/0.5),rgb(40_34_26/0.18)_70%,transparent)] mix-blend-multiply"
      />
    </div>
  )
}
