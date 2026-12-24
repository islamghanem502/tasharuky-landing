import type { Campaign } from '@/types/content'
import Button from '@/components/shared/Button'
import PrintGauge from '@/components/campaign/PrintGauge'
import { useInView } from '@/hooks/useInView'
import { useLocale } from '@/i18n/locale'
import { left, money } from '@/lib/campaign'
import { cn } from '@/lib/utils'

type Props = { campaign: Campaign; href: string; flip?: boolean }

// A campaign as one long pill of the guide's pattern: photo at one end, its print at the other, words between. Coming
// into view, it stretches out of the print's disc. `flip` swaps the ends. On phones it is a card, photo first.
export default function CampaignPill({ campaign, href, flip }: Props) {
  const { t } = useLocale()
  const { ref, seen } = useInView<HTMLElement>(0.3) // watches the whole row: the pill itself is cut while it is shut
  const { category, title, text, photo, raised, target } = campaign

  return (
    <article ref={ref}>
      <div
        className={cn(
          'grid grid-cols-[minmax(0,1fr)_auto] gap-x-4 rounded-[44px] bg-ivory p-3 pb-6',
          '[grid-template-areas:"photo_photo"_"head_gauge"_"text_text"_"foot_foot"]',
          'sm:grid-cols-[38%_minmax(0,1fr)_auto] sm:grid-rows-[auto_auto_1fr] sm:gap-x-6 sm:rounded-[72px] sm:pb-3 lg:gap-x-10',
          'sm:[grid-template-areas:"photo_head_gauge"_"photo_text_text"_"photo_foot_foot"]',
          'xl:h-(--pill) xl:grid-rows-[1fr_auto_1fr] xl:content-center xl:gap-x-8 xl:rounded-full xl:[--pill:288px]',
          flip
            ? 'xl:grid-cols-[auto_minmax(0,1fr)_30%] xl:[grid-template-areas:"gauge_head_photo"_"gauge_text_photo"_"gauge_foot_photo"]'
            : 'xl:grid-cols-[30%_minmax(0,1fr)_auto] xl:[grid-template-areas:"photo_head_gauge"_"photo_text_gauge"_"photo_foot_gauge"]',
          'transition-[clip-path,opacity] duration-1100 ease-soft',
          !seen && 'opacity-0',
          !seen && (flip ? 'xl:pill-shut-start' : 'xl:pill-shut-end'),
          seen && 'xl:pill-open',
        )}
      >
        <img
          src={photo.src}
          alt={photo.alt}
          loading="lazy"
          style={{ objectPosition: photo.at }}
          className="h-52 w-full rounded-full object-cover [grid-area:photo] sm:h-full sm:min-h-72 sm:rounded-[60px] xl:h-[calc(var(--pill)-24px)] xl:min-h-0 xl:self-center xl:rounded-full"
        />

        <div className="px-3 pt-5 [grid-area:head] sm:px-0 sm:pt-6 xl:self-end xl:pt-0">
          <p className="text-[15px] font-semibold text-crimson">{category}</p>
          <h3 className="mt-1 text-2xl leading-snug font-bold text-blue sm:text-[28px] lg:text-[32px] xl:leading-tight">{title}</h3>
        </div>

        <p className="mt-2 px-3 text-base/[1.75] text-pretty [grid-area:text] sm:px-0 sm:pe-6 xl:pe-0 en:leading-normal">{text}</p>

        <PrintGauge
          campaign={campaign}
          on={seen}
          className="mt-5 size-24 self-start [grid-area:gauge] sm:me-3 sm:mt-6 sm:size-28 lg:size-36 xl:m-0 xl:self-center xl:size-[calc(var(--pill)-24px)]"
        />

        <div className="mt-4 flex flex-col gap-4 px-3 [grid-area:foot] sm:px-0 sm:pb-6 lg:flex-row lg:items-start lg:gap-6 xl:gap-5 xl:pb-0">
          <p className="text-[15px]/[1.75] tabular-nums lg:whitespace-nowrap">
            <span className="block">
              {t.raised} <b className="text-lg font-bold text-ink">{money(raised)}</b> {t.of} {money(target)}
            </span>
            <span className="block">
              {t.left} {money(left(campaign))}
            </span>
          </p>
          <Button href={href} className="self-start hover:bg-crimson hover:text-ivory">
            {t.leaveImpact}
            <span className="sr-only">: {title}</span>
          </Button>
        </div>
      </div>
    </article>
  )
}
