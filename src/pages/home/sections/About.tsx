import type { AboutContent } from '@/types/content'
import Button from '@/components/shared/Button'
import SectionHeading from '@/components/shared/SectionHeading'
import { usePaths } from '@/hooks/usePaths'
import PrintWave from './art/PrintWave'

type Props = { about: AboutContent }

// The words stand over the quiet end of the wave
const column = 'lg:w-[400px] xl:w-[500px] en:xl:w-[530px]'

// Who they are, at a glance: one sentence, the way to give, and a picture that says the rest. No word waits for a motion.
export default function About({ about }: Props) {
  const paths = usePaths()

  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="group relative isolate overflow-hidden bg-ivory section-y max-lg:pb-0 lg:min-h-160 min-[106rem]:min-h-180"
    >
      <div className="wrap">
        <div className={column}>
          <SectionHeading id="about-title" heading={about} />
          <Button href={paths.link(about.cta.href)} className="mt-5 hover:bg-crimson hover:text-ivory max-sm:w-full max-sm:justify-between lg:mt-7">
            {about.cta.label}
          </Button>
        </div>
      </div>

      {/* the wave runs off the bottom of the section */}
      <PrintWave
        {...about.art}
        className="-mt-3 sm:-mt-10 lg:absolute lg:end-0 lg:bottom-0 lg:-z-10 lg:mt-0 lg:w-[94%] lg:max-w-[1360px] min-[106rem]:max-w-[1640px]"
      />
    </section>
  )
}
