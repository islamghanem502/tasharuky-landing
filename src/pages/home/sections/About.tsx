import { HandHeart, Plant, TrendUp, type Icon } from '@phosphor-icons/react'
import type { AboutContent, Point } from '@/types/content'
import CutPhoto from '@/components/brand/CutPhoto'
import { fingerprint } from '@/components/brand/paths'
import Button from '@/components/shared/Button'
import SectionHeading from '@/components/shared/SectionHeading'
import { usePaths } from '@/hooks/usePaths'
import { cn } from '@/lib/utils'

type Props = { about: AboutContent }

const marks: Record<Point['id'], { Icon: Icon; tone: string }> = {
  dignity: { Icon: HandHeart, tone: 'bg-crimson text-ivory' },
  results: { Icon: TrendUp, tone: 'bg-blue text-ivory' },
  lasting: { Icon: Plant, tone: 'bg-gold text-ink' },
}

// Who they are, at a glance: one sentence, three short reasons to trust them, and the way to give. Nothing here moves.
export default function About({ about }: Props) {
  const paths = usePaths()

  return (
    <section id="about" aria-labelledby="about-title" className="bg-ivory section-y">
      <div className="wrap grid items-center gap-x-16 gap-y-5 lg:grid-cols-[minmax(0,1fr)_440px] xl:grid-cols-[minmax(0,1fr)_480px]">
        <SectionHeading id="about-title" heading={about} className="lg:self-end" />

        <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1">
          <CutPhoto
            photo={about.photo}
            className="h-36 o-corners-32 object-[50%_30%] sm:h-72 lg:h-[430px] lg:o-corners-60"
            gapClassName="size-[90.7px] lg:size-[153px]"
          >
            <span className="absolute end-0 bottom-0 grid size-16 place-items-center o-corners-full bg-crimson lg:size-27">
              <svg aria-hidden="true" viewBox="0 0 100 102" className="w-9 fill-ivory lg:w-15">
                {fingerprint.map((d) => (
                  <path key={d} d={d} />
                ))}
              </svg>
            </span>
          </CutPhoto>
        </div>

        <div className="lg:self-start">
          {/* on phones the headings are enough, so the button stays on the first screen */}
          <ul className="grid grid-cols-3 gap-3 max-sm:text-center sm:gap-6">
            {about.points.map(({ id, title, text }) => {
              const { Icon, tone } = marks[id]
              return (
                <li key={id}>
                  <span className={cn('grid size-12 place-items-center o-corners-full max-sm:mx-auto', tone)}>
                    <Icon aria-hidden="true" weight="fill" className="size-6" />
                  </span>
                  <h3 className="mt-2 text-sm/[1.45] font-bold text-balance text-blue sm:mt-3 sm:text-lg/[1.45]">{title}</h3>
                  <p className="text-[15px]/[1.6] max-sm:hidden en:leading-normal">{text}</p>
                </li>
              )
            })}
          </ul>

          <Button href={paths.link(about.cta.href)} className="mt-6 hover:bg-crimson hover:text-ivory max-sm:w-full max-sm:justify-between lg:mt-8">
            {about.cta.label}
          </Button>
        </div>
      </div>
    </section>
  )
}
