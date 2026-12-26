import type { AboutContent } from '@/types/content'
import Button from '@/components/shared/Button'
import SectionHeading from '@/components/shared/SectionHeading'
import { usePaths } from '@/hooks/usePaths'

type Props = { about: AboutContent }

// Who they are, in two halves: the words and the way to give, beside the logo's print as a land that people live on.
export default function About({ about }: Props) {
  const paths = usePaths()

  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="overflow-hidden bg-crimson section-y text-ivory [--focus:var(--color-gold)] max-lg:pb-8 lg:pb-12"
    >
      <div className="wrap grid items-center gap-x-4 gap-y-6 lg:grid-cols-[6fr_7fr]">
        <div>
          <SectionHeading id="about-title" heading={about} dark />
          <Button href={paths.link(about.cta.href)} className="mt-6 lg:mt-8">
            {about.cta.label}
          </Button>
        </div>

        {/* cut out on the section's own crimson, shadows included */}
        <img
          src={about.photo.src}
          alt={about.photo.alt}
          width={1088}
          height={917}
          loading="lazy"
          className="mx-auto h-auto w-full max-w-[560px] lg:max-w-none"
        />
      </div>
    </section>
  )
}
