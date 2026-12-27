import type { AboutContent } from '@/types/content'
import Button from '@/components/shared/Button'
import SectionHeading from '@/components/shared/SectionHeading'
import { usePaths } from '@/hooks/usePaths'

type Props = { about: AboutContent }

// Who they are, in two halves: the words, their vision and mission and a way to how they work, beside the logo's print as a crimson land with small people on it.
export default function About({ about }: Props) {
  const paths = usePaths()

  return (
    <section id="about" aria-labelledby="about-title" className="overflow-hidden bg-ivory section-y max-lg:pb-6 lg:pb-10">
      {/* phones: words, button, picture, then the vision and mission, so the picture is not left for the end */}
      <div className="wrap grid gap-x-12 lg:grid-cols-[minmax(0,1fr)_46%] lg:grid-rows-[1fr_auto_auto_auto_1fr]">
        <SectionHeading id="about-title" heading={about} className="lg:row-start-2" />

        <Button href={paths.link(about.cta.href)} variant="quiet" className="mt-6 justify-self-start lg:col-start-1 lg:row-start-4">
          {about.cta.label}
        </Button>

        {/* on plain white, multiplied onto the section's ivory; as tall as the words beside it */}
        <img
          src={about.photo.src}
          alt={about.photo.alt}
          width={1240}
          height={980}
          loading="lazy"
          className="mx-auto mt-5 h-auto w-full max-w-[560px] mix-blend-multiply lg:col-start-2 lg:row-span-5 lg:row-start-1 lg:mt-0 lg:max-w-none lg:self-center"
        />

        <dl className="mt-4 grid gap-x-8 gap-y-4 border-t border-blue/15 pt-5 sm:grid-cols-2 lg:col-start-1 lg:row-start-3 lg:mt-5">
          {about.points.map((p) => (
            <div key={p.id}>
              <dt className="font-bold text-ink">{p.title}</dt>
              <dd className="mt-1 text-[15px]/[1.8] text-pretty en:leading-[1.6]">{p.text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
