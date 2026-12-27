import { useSearchParams } from 'react-router'
import type { Campaign, CampaignsPage as PageContent, FieldId, SiteContent } from '@/types/content'
import CampaignCard from '@/components/campaign/CampaignCard'
import Select from '@/components/form/Select'
import PageHero from '@/components/layout/PageHero'
import SiteFooter from '@/components/layout/SiteFooter'
import SiteHeader from '@/components/layout/SiteHeader'
import Figures from '@/components/shared/Figures'
import { useStaticMeta } from '@/hooks/usePageMeta'
import { useLocale } from '@/i18n/locale'
import { fold, isOpen, left, pct } from '@/lib/campaign'
import { money, number } from '@/lib/format'
import Empty from './Empty'
import Toolbar from './Toolbar'

const sorts = ['near', 'ending', 'need'] as const
type Sort = (typeof sorts)[number]

type Props = { site: SiteContent; page: PageContent; list: Campaign[] }

const order: Record<Sort, (a: Campaign, b: Campaign) => number> = {
  near: (a, b) => pct(b) - pct(a),
  ending: (a, b) => (a.ends ?? '9999').localeCompare(b.ends ?? '9999'), // no end date: last
  need: (a, b) => left(b) - left(a),
}

// All campaigns, open ones first. Field, search and sort are kept in the URL.
export default function CampaignsPage({ site, page, list }: Props) {
  useStaticMeta('campaigns')
  const { t } = useLocale()
  const [params, setParams] = useSearchParams()
  const fields = [...new Set(list.map((c) => c.category))]
  const field = fields.find((f) => f === params.get('field'))
  const sort = sorts.find((s) => s === params.get('sort')) ?? 'near'
  const q = params.get('q') ?? ''

  const set = (key: string, value?: string) =>
    setParams(
      (p) => {
        if (value) p.set(key, value)
        else p.delete(key)
        return p
      },
      { replace: true },
    )

  const words = fold(q).split(/\s+/).filter(Boolean)
  const shown = list
    .filter((c) => !field || c.category === field)
    .filter((c) => words.every((w) => fold(c.title).includes(w)))
    .sort((a, b) => Number(isOpen(b)) - Number(isOpen(a)) || order[sort](a, b)) // ended campaigns last

  const open = list.filter(isOpen)
  const sum = (of: (c: Campaign) => number) => open.reduce((total, c) => total + of(c), 0)
  const figures = [
    { value: number(open.length), label: t.openCampaigns },
    { value: money(sum((c) => c.raised)), label: t.raisedSoFar },
    { value: number(sum((c) => c.donors)), label: t.contributorsLabel },
  ]

  return (
    <>
      <SiteHeader site={site} current="/campaigns" />
      <main id="main">
        <PageHero
          crumbs={[{ label: t.campaigns }]}
          lead={page.lead}
          title={page.title}
          accent={page.accent}
          text={page.text}
          aside={<Figures list={figures} />}
        />

        <section aria-label={t.campaigns} className="pb-(--section-y)">
          <div className="wrap">
            <Toolbar
              fields={fields.map((id: FieldId) => ({ id, count: list.filter((c) => c.category === id).length }))}
              total={list.length}
              field={field}
              q={q}
              onField={(f) => set('field', f)}
              onSearch={(v) => set('q', v)}
            />

            <div className="mt-5 flex items-center justify-between gap-4 md:mt-6">
              <output className="text-[15px] font-semibold">{t.found(shown.length)}</output>
              <Select
                label={t.sortBy}
                value={sort}
                options={sorts.map((s) => ({ value: s, label: t.sorts[s] }))}
                onChange={(s) => set('sort', s === 'near' ? undefined : s)}
              />
            </div>

            {shown.length > 0 ? (
              <ul className="mt-3 grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
                {shown.map((c) => (
                  <li key={c.id}>
                    <CampaignCard campaign={c} heading="h2" />
                  </li>
                ))}
              </ul>
            ) : (
              <Empty onReset={() => setParams({}, { replace: true })} />
            )}
          </div>
        </section>
      </main>
      <SiteFooter site={site} current="/campaigns" />
    </>
  )
}
