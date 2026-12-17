import type { Campaign, StoriesPage } from '@/types/content'
import Underline from '@/components/brand/Underline'
import StoryCard from '@/components/campaign/StoryCard'
import Button from '@/components/shared/Button'
import { usePaths } from '@/hooks/usePaths'
import { useLocale } from '@/i18n/locale'

type Props = { page: StoriesPage; list: Campaign[] }

// The latest success stories, with a link to all of them
export default function Stories({ page, list }: Props) {
  const { t } = useLocale()
  const paths = usePaths()

  return (
    <section id="stories" aria-labelledby="stories-title" className="sheet section-y bg-page">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl min-w-0 flex-1 basis-[22rem]">
            <p className="eyebrow">{page.lead}</p>
            <h2 id="stories-title" className="section-title mt-2">
              {page.title} <Underline className="fill-green-light">{page.accent}</Underline>
            </h2>
            <p className="section-text mt-3">{page.text}</p>
          </div>
          <Button href={paths.stories} variant="outline">
            {t.allStories}
          </Button>
        </div>

        <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {list.slice(0, 3).map((c) => (
            <li key={c.id}>
              <StoryCard c={c} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
