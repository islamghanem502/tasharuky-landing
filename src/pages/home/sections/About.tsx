import type { About as AboutContent, Goal } from '@/types/content'
import Underline from '@/components/brand/Underline'
import { useCountUp } from '@/hooks/useCountUp'
import { useInView } from '@/hooks/useInView'
import { useLocale } from '@/i18n/locale'
import { number, plus } from '@/lib/format'
import { cn } from '@/lib/utils'

type Props = { about: AboutContent; goals: Goal[] }

// About: text and vision, goals beside the image on wide screens
export default function About({ about, goals }: Props) {
  const { dir, t } = useLocale()
  const { ref, values } = useCountUp<HTMLDListElement>(about.figures.map((f) => f.value))

  return (
    <section id="about" aria-labelledby="about-title" className="bg-white pt-[calc(var(--section-y)/2)] pb-(--section-y)">
      <div className="wrap grid gap-x-14 gap-y-8 lg:grid-cols-[1fr_400px] lg:grid-rows-[auto_1fr] xl:grid-cols-[1fr_440px] xl:gap-x-20">
        <div className="lg:col-start-1">
          <p className="text-[13px] font-bold text-rust sm:text-sm">
            {about.area} · {t.since} {about.since}
          </p>
          <h2 id="about-title" className="mt-2 font-display text-[clamp(1.7rem,3.2vw,2.6rem)] leading-tight font-bold text-forest">
            {about.title} <Underline className="fill-soil">{about.accent}</Underline>
          </h2>
          <p className="mt-4 max-w-[36em] text-[15px] text-ink/80 sm:text-base">{about.text}</p>

          {/* real totals, then who they are */}
          <dl ref={ref} className="mt-6 flex max-w-[36em] gap-x-7 border-t border-line pt-5 sm:gap-x-10">
            {about.figures.map((f, i) => (
              <div key={f.label} className="flex flex-col-reverse gap-1.5 not-first:border-s not-first:border-line not-first:ps-7 sm:not-first:ps-10">
                <dt className="text-[13px] font-medium text-muted sm:text-sm">{f.label}</dt>
                <dd className="font-display text-[clamp(1.75rem,3vw,2.4rem)] leading-none font-bold text-forest tabular-nums">
                  {f.plus ? plus(values[i], dir) : number(values[i])}
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 max-w-[36em] text-[13.5px] leading-relaxed text-muted sm:text-[14.5px]">
            <b className="font-semibold text-rust">{about.serves.title}</b> {about.serves.text}
          </p>
        </div>

        <Collage about={about} />

        <div className="lg:col-start-1">
          <figure className="border-s-2 border-soil ps-4">
            <figcaption className="font-display text-[15px] font-bold text-forest">{t.vision}</figcaption>
            <blockquote className="mt-1 text-[14.5px] text-ink/80 sm:text-[15px]">{about.vision}</blockquote>
          </figure>

          <h3 className="mt-7 font-display text-lg font-bold text-forest sm:text-xl">{about.goalsTitle}</h3>
          <ol className="mt-3 grid grid-cols-2 gap-2.5 sm:gap-3">
            {goals.map((g, i) => (
              <li key={g.id} className="rounded-2xl bg-paper px-3.5 py-3 sm:px-4 sm:py-3.5">
                <h4 className="flex items-baseline gap-2 font-display text-[15px] font-bold sm:gap-2.5 text-forest sm:text-[17px]">
                  <span aria-hidden="true" className="text-[20px] leading-none text-transparent sm:text-[22px] [-webkit-text-stroke:1.2px_var(--color-soil)]">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  {g.title}
                </h4>
                <p className="mt-1.5 text-[13px] leading-relaxed text-muted sm:text-[13.5px]">{g.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}

// The house sits inside a green box whose bottom edge is the ground of the image (cut at the rubble base);
// only the tree rises out of the top (box starts at the roof, 41.7%). Its shadow falls on the green on both
// sides, dark at the ground and fading upward.
function Collage({ about }: { about: AboutContent }) {
  const { ref, seen } = useInView<HTMLDivElement>(0.35)
  const rise = cn('w-full transition-[translate] duration-[1.4s] ease-soft', !seen && 'motion-safe:translate-y-[9%]')

  return (
    <div
      ref={ref}
      className="relative mx-auto w-full max-w-[360px] self-center [--r:22px] sm:max-w-[400px] sm:[--r:28px] lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:max-w-none"
    >
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-[41.7%] bottom-0 overflow-hidden rounded-(--r) bg-forest shadow-[inset_0_16px_24px_-18px_rgb(0_0_0/0.35),0_28px_50px_-28px_rgb(7_58_47/0.7)]"
      >
        <div className="grain absolute inset-0" />
      </div>

      {/* shadow on the green only */}
      <div aria-hidden="true" className="absolute inset-0 px-[7%] [clip-path:inset(41.7%_0_0_0_round_var(--r))]">
        <div className="origin-bottom scale-x-[1.07] opacity-85 blur-[9px] brightness-0 [mask-image:linear-gradient(to_top,black_10%,transparent_80%)]">
          <img src={about.image.src} alt="" width={900} height={972} loading="lazy" className={rise} />
        </div>
      </div>

      <div className="relative px-[7%] [clip-path:inset(-20%_0_0_0_round_0_0_var(--r)_var(--r))]">
        <img src={about.image.src} alt={about.image.alt} width={900} height={972} loading="lazy" className={rise} />
      </div>
    </div>
  )
}
