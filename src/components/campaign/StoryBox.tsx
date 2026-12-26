import type { Campaign } from '@/types/content'
import Progress from '@/components/campaign/Progress'
import ShareButton from '@/components/campaign/ShareButton'
import Button from '@/components/shared/Button'
import { usePaths } from '@/hooks/usePaths'
import { useLocale } from '@/i18n/locale'

// Side box of a completed campaign: its whole print, thanks, and the way to the next campaign
export default function StoryBox({ c }: { c: Campaign }) {
  const { t } = useLocale()
  const paths = usePaths()

  return (
    <section id="support" aria-labelledby="story-title" className="panel p-5 sm:p-6">
      <h2 id="story-title" className="text-xl/[1.5] font-bold text-ink">
        {t.storyThanksTitle}
      </h2>
      <div className="my-4">
        <Progress c={c} />
      </div>
      <p className="text-[15px]/[1.8]">{t.storyThanksText}</p>
      <Button href={paths.campaigns} className="mt-5 w-full justify-between">
        {t.joinNext}
      </Button>
      <div className="mt-4 flex justify-center border-t border-line pt-3">
        <ShareButton title={c.title} />
      </div>
    </section>
  )
}
