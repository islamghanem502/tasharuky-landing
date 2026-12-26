import type { AboutContent } from '@/types/content'
import Button from '@/components/shared/Button'
import SectionHeading from '@/components/shared/SectionHeading'
import { usePaths } from '@/hooks/usePaths'

type Props = { about: AboutContent }

// Who they are, in two halves: the words and the way to give, beside the logo's print as a land that people live on.
export default function About({ about }: Props) {
  const paths = usePaths()

  return (
    <section id="about" aria-labelledby="about-title" className="overflow-hidden bg-ivory section-y max-lg:pb-8 lg:pb-12">
      <div className="wrap grid items-center gap-x-4 gap-y-6 lg:grid-cols-[6fr_7fr]">
        <div>
          <SectionHeading id="about-title" heading={about} />
          <Button href={paths.link(about.cta.href)} className="mt-6 lg:mt-8">
            {about.cta.label}
          </Button>
        </div>

        {/* cut out for the section's ivory, its soft shadows kept */}
        <img
          src={about.photo.src}
          alt={about.photo.alt}
          width={1228}
          height={1048}
          loading="lazy"
          className="mx-auto h-auto w-full max-w-[560px] lg:max-w-none"
        />
      </div>
    </section>
  )
}
