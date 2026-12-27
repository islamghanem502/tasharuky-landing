import type { Campaign } from '@/types/content'
import Heart from '@/components/brand/Heart'
import CampaignPhoto from '@/components/campaign/CampaignPhoto'
import Stamp from '@/components/campaign/Stamp'
import Button from '@/components/shared/Button'
import { useInView } from '@/hooks/useInView'
import { usePaths } from '@/hooks/usePaths'
import { useLocale } from '@/i18n/locale'
import { money } from '@/lib/format'
import { cn } from '@/lib/utils'

type Props = { c: Campaign; heading?: 'h2' | 'h3'; featured?: boolean }

// A completed campaign, on the campaigns' own card: its photo with a heart and a thank you
// where the open ones have their print, what it covered and what was raised.
// `featured` lays it out wide on computers, photo beside the words.
export default function StoryCard({ c, heading: Title = 'h3', featured }: Props) {
  const { t } = useLocale()
  const paths = usePaths()
  const { ref, seen } = useInView<HTMLElement>(0.35)

  return (
    <article
      ref={ref}
      className="group/card @container h-full o-corners-36 border-[1.5px] border-gold/50 bg-ivory transition-[border-color] duration-300 hover:border-gold"
    >
      <div className={cn('flex h-full flex-col p-2 @min-[318px]:p-2.5', featured && 'lg:flex-row lg:items-center')}>
        <CampaignPhoto
          photo={c.photo}
          stamp={
            <Stamp on={seen} className="size-full">
              <Heart className="w-[34px] fill-gold motion-safe:group-hover/card:animate-beat @min-[318px]:w-[38px]" />
              <b className="mt-1 text-[13px] leading-none font-bold @min-[318px]:text-sm">{t.thankYou}</b>
            </Stamp>
          }
          className={cn(featured && 'lg:w-1/2 lg:shrink-0')}
        />

        <div className={cn('flex flex-1 flex-col px-2.5 pt-3.5 pb-2.5', featured && 'lg:px-10 lg:py-6')}>
          <p className="flex justify-between gap-3 text-sm/[1.5] tabular-nums">
            <span className="font-semibold">{t.category[c.category]}</span>
            <span>{t.donors(c.donors)}</span>
          </p>
          <Title className={cn('mt-1 text-[17px]/[1.5] font-bold text-ink', featured && 'lg:mt-2 lg:text-[28px]/[1.45]')}>{c.title}</Title>
          {c.impact && <p className={cn('mt-1 text-[15px]/[1.7]', featured && 'lg:mt-2 lg:text-lg/[1.7]')}>{c.impact}</p>}

          <div className={cn('mt-auto flex flex-wrap items-center justify-between gap-x-4 gap-y-2 pt-4', featured && 'lg:mt-0')}>
            <p className="text-[15px]/[1.6] tabular-nums">
              {t.raised} <b className={cn('text-lg/none font-bold text-ink', featured && 'lg:text-2xl/none')}>{money(c.raised)}</b>
            </p>
            <Button href={paths.story(c.id)} variant="quiet" small>
              {t.seeImpact}
              <span className="sr-only">: {c.title}</span>
            </Button>
          </div>
        </div>
      </div>
    </article>
  )
}
