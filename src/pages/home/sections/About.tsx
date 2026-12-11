import type { About as AboutContent, Goal } from '@/types/content'
import Underline from '@/components/brand/Underline'
import { useInView } from '@/hooks/useInView'
import { cn } from '@/lib/utils'

type Props = { about: AboutContent; goals: Goal[] }

// About: text and vision, goals beside the image on wide screens
export default function About({ about, goals }: Props) {
  return (
    <section id="about" aria-labelledby="about-title" className="bg-white pt-[calc(var(--section-y)/2)] pb-(--section-y)">
      <div className="wrap grid gap-x-14 gap-y-8 lg:grid-cols-[1fr_400px] lg:grid-rows-[auto_1fr] xl:grid-cols-[1fr_440px] xl:gap-x-20">
        <div className="lg:col-start-1">
          <p className="text-[13px] font-bold text-rust sm:text-sm">
            {about.area} · منذ {about.since}
          </p>
          <h2 id="about-title" className="mt-2 font-display text-[clamp(1.7rem,3.2vw,2.6rem)] leading-tight font-bold text-forest">
            {about.title} <Underline className="fill-soil">{about.accent}</Underline>
          </h2>
          <p className="mt-4 max-w-[36em] text-[15px] text-ink/80 sm:text-base">{about.text}</p>
        </div>

        <Collage about={about} />

        <div className="lg:col-start-1">
          <figure className="border-s-2 border-soil ps-4">
            <figcaption className="font-display text-[15px] font-bold text-forest">رؤيتنا</figcaption>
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

// Image rising out of a green box: the box starts at the house's top floor (45.4%) and clips the image at its
// bottom corners. A blurred copy of the image, clipped to the box, is its shadow on the green.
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
        className="absolute inset-x-0 top-[45.4%] bottom-0 overflow-hidden rounded-(--r) bg-forest shadow-[inset_0_20px_28px_-20px_rgb(0_0_0/0.5),0_28px_50px_-28px_rgb(7_58_47/0.7)]"
      >
        <div className="grain absolute inset-0" />
      </div>

      {/* shadow on the green only */}
      <div aria-hidden="true" className="absolute inset-0 px-[3%] [clip-path:inset(45.4%_0_0_0_round_var(--r))]">
        <div className="translate-x-[-5%] translate-y-[1.5%] opacity-70 blur-[7px] brightness-0">
          <img src={about.image.src} alt="" width={900} height={1043} loading="lazy" className={rise} />
        </div>
      </div>

      <div className="relative px-[3%] [clip-path:inset(-20%_0_0_0_round_0_0_var(--r)_var(--r))]">
        <img src={about.image.src} alt={about.image.alt} width={900} height={1043} loading="lazy" className={rise} />
      </div>
    </div>
  )
}
