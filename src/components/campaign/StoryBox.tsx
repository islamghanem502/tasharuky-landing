import type { Campaign } from '@/types/content'
import Heart from '@/components/brand/Heart'
import ShareButton from '@/components/campaign/ShareButton'
import Button from '@/components/shared/Button'
import { usePaths } from '@/hooks/usePaths'
import { useLocale } from '@/i18n/locale'
import { money } from '@/lib/format'

// Beside a completed campaign, where an open one has its box to give: a card of thanks, and the way to the next campaign
export default function StoryBox({ c }: { c: Campaign }) {
  const { t } = useLocale()
  const paths = usePaths()

  return (
    <section
      id="support"
      aria-labelledby="story-title"
      className="group/card o-corners-36 bg-crimson px-5 pt-7 pb-3 text-center text-ivory [--focus:var(--color-gold)] sm:px-7 lg:pt-8"
    >
      <Heart className="mx-auto w-24 fill-gold motion-safe:group-hover/card:animate-beat lg:w-28" />
      <h2 id="story-title" className="mt-4 text-[26px]/[1.4] font-bold">
        {t.thanksToAll}
      </h2>
      <p className="mt-1 text-[15px]/[1.7] text-ivory/90">{t.thanksForStory}</p>
      <p className="mt-4 flex items-baseline justify-center gap-2.5 text-[15px] tabular-nums">
        <span>
          {t.raised} <b className="text-xl/none font-bold">{money(c.raised)}</b>
        </span>
        <span aria-hidden="true">·</span>
        <span>{t.donors(c.donors)}</span>
      </p>
      <Button href={paths.campaigns} variant="bright" className="mt-5 w-full justify-between">
        {t.joinNext}
      </Button>
      <div className="mt-1.5">
        <ShareButton title={c.title} dark />
      </div>
    </section>
  )
}
