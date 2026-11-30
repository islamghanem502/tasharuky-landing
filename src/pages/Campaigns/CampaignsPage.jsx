import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useSearchParams } from 'react-router'
import Button from '../../components/Button'
import CampaignCard from '../../components/CampaignCard'
import Dropdown from '../../components/Dropdown'
import Footer from '../../components/Footer'
import Highlight from '../../components/Highlight'
import Navbar from '../../components/Navbar'
import TatreezBand from '../../components/TatreezBand'
import { campaigns, sectors } from '../../data/campaigns'
import { gsap, reduced, ScrollTrigger, useGSAP } from '../../lib/gsap'

// Arabic written more than one way (hamza on alef, taa marbuta, alef maqsura, tashkeel) made the same,
// so a search finds a campaign however it is typed.
const plain = (s) =>
  s
    .toLowerCase()
    .replace(/[ً-ْـ]/g, '')
    .replace(/[أإآ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي')

// "n projects" the way Arabic counts: مشروع واحد، مشروعان، 3–10 مشاريع، 11–99 مشروعًا، 100 مشروع
const howMany = (n) => {
  const b = (t) => <b className="font-extrabold text-ink tabular-nums">{t}</b>
  if (n === 1) return b('مشروع واحد')
  if (n === 2) return b('مشروعان')
  const r = n % 100
  return (
    <>
      {b(n)} {r >= 3 && r <= 10 ? 'مشاريع' : r >= 11 ? 'مشروعًا' : 'مشروع'}
    </>
  )
}

const progress = (c) => c.raised / c.goal
const isDone = (c) => c.raised >= c.goal

const SORTS = [
  { id: 'suggested', label: 'المقترحة' }, // the site's own order
  { id: 'need', label: 'الأكثر احتياجًا', by: (a, b) => progress(a) - progress(b) },
  { id: 'close', label: 'الأقرب للاكتمال', by: (a, b) => isDone(a) - isDone(b) || progress(b) - progress(a) },
  { id: 'backers', label: 'الأكثر دعمًا', by: (a, b) => b.backers - a.backers },
]
const STATUSES = [
  { id: 'all', label: 'الكل' },
  { id: 'open', label: 'تحتاج دعمك' },
  { id: 'done', label: 'مكتملة' },
]

const Search = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
    <circle cx="11" cy="11" r="7" />
    <path d="m20 20-4.2-4.2" />
  </svg>
)

const chip =
  'inline-flex h-10 flex-none items-center gap-2 rounded-full border px-4 text-sm font-bold whitespace-nowrap transition-colors duration-200'

// The campaigns in a tidy grid: search, choose a sector, show only those that still need support
// (or only the completed ones), and sort. The choices live in the address, so a filtered list can be
// shared. When the list changes, the cards simply fade in where they now are.
export default function CampaignsPage() {
  const [params, setParams] = useSearchParams()
  const q = params.get('q') || ''
  const sector = params.get('sector') || ''
  const status = params.get('status') || 'all'
  const sort = params.get('sort') || 'suggested'
  const [text, setText] = useState(q) // what is in the search box, kept here so typing never waits for the list
  const root = useRef(null)
  const chips = useRef(null)

  // open at the top (braces: scrollTo returns a promise in newer browsers, and an effect may only return a cleanup)
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [])

  // on phones the sectors are a row you swipe: keep the chosen one in sight (also when the page opens
  // on a shared link with a sector already chosen)
  const firstChip = useRef(true)
  useEffect(() => {
    const row = chips.current
    const on = row?.querySelector('[aria-checked="true"]')
    if (!on || row.scrollWidth <= row.clientWidth) return
    const r = row.getBoundingClientRect()
    const c = on.getBoundingClientRect()
    if (c.left >= r.left + 16 && c.right <= r.right - 16) return
    row.scrollBy({ left: c.left + c.width / 2 - (r.left + r.width / 2), behavior: firstChip.current || reduced() ? 'instant' : 'smooth' })
    firstChip.current = false
  }, [sector])

  // change one choice (the rest stay).
  // It starts from the address as it is now, not as it was at the last render: the router applies a
  // change a moment later, and two quick choices must not undo each other.
  const choose = (key, value, fallback = '') => {
    const next = new URLSearchParams(window.location.search)
    if (!value || value === fallback) next.delete(key)
    else next.set(key, value)
    setParams(next, { replace: true, preventScrollReset: true })
  }
  const clear = () => {
    setText('')
    setParams({}, { replace: true, preventScrollReset: true })
  }

  const list = useMemo(() => {
    // every word has to appear somewhere, in any order; "ال" at the start of a word is not required
    const words = plain(q)
      .split(/\s+/)
      .filter(Boolean)
      .map((w) => w.replace(/^ال(?=..)/, ''))
    const found = campaigns.filter(
      (c) =>
        (!sector || c.sector === sector) &&
        (status === 'all' || (status === 'done' ? isDone(c) : !isDone(c))) &&
        words.every((w) => plain(`${c.name} ${c.text} ${c.sector}`).includes(w)),
    )
    const order = SORTS.find((s) => s.id === sort)?.by
    return order ? [...found].sort(order) : found
  }, [q, sector, status, sort])
  const shownIds = list.map((c) => c.id).join()
  const filtered = q || sector || status !== 'all' || sort !== 'suggested'

  // the header comes in, and the first cards rise one after another
  useGSAP(
    () => {
      if (reduced()) return
      gsap
        .timeline()
        .from('.page-in', { y: 16, opacity: 0, duration: 0.8, stagger: 0.08, clearProps: 'transform,opacity' })
        .from(gsap.utils.toArray('.campaign-card').slice(0, 6), { y: 24, opacity: 0, duration: 0.7, stagger: 0.07, clearProps: 'transform,opacity' }, 0.25)
    },
    { scope: root },
  )

  // when the list changes, nothing flies about: the cards fade in where they now are, a moment apart
  // (only when the cards themselves change, so typing that finds the same ones does nothing)
  const firstList = useRef(true)
  useGSAP(
    () => {
      if (firstList.current) {
        firstList.current = false
        return
      }
      ScrollTrigger.refresh() // the cards moved: their "seen" lines move with them
      if (reduced()) return
      gsap.fromTo(
        gsap.utils.toArray('.campaign-card').slice(0, 9),
        { opacity: 0, y: 8 },
        { opacity: 1, y: 0, duration: 0.35, ease: 'power2.out', stagger: 0.035, overwrite: true, clearProps: 'transform,opacity' },
      )
    },
    { scope: root, dependencies: [shownIds] },
  )

  return (
    <div ref={root}>
      <title>كل المشاريع — تشاركي</title>
      <TatreezBand />
      <Navbar />

      <main id="main">
        {/* the page's head: where you are, and what this is */}
        <header className="bg-surface pt-[calc(var(--nav-top)+var(--nav-h)+28px)] pb-[calc(40px+var(--sheet-r))] md:pt-[calc(var(--nav-top)+var(--nav-h)+48px)] md:pb-[calc(52px+var(--sheet-r))]">
          <div className="wrap-wide">
            <nav aria-label="مسار الصفحة" className="page-in flex items-center gap-2 text-sm text-muted">
              <Link to="/" className="transition-colors hover:text-ink">
                الرئيسية
              </Link>
              <span aria-hidden="true">‹</span>
              <span className="font-semibold text-ink" aria-current="page">
                المشاريع
              </span>
            </nav>

            <h1 className="page-in mt-4 text-[34px] leading-[1.3] font-extrabold md:text-[46px]">
              كل <Highlight delay={300}>المشاريع</Highlight>
            </h1>
            <p className="page-in mt-3 max-w-[36em] text-base text-muted md:text-lg">
              كل مشروع هنا موثّق. اختر القطاع الأقرب لقلبك، وتابع ما جُمع له وما تبقّى حتى يكتمل.
            </p>
          </div>
        </header>

        <section className="sheet bg-page pt-8 pb-[calc(var(--section-y)+var(--sheet-r))] md:pt-10" aria-label="المشاريع">
          <div className="wrap-wide">
            {/* ── the choices ── */}
            {/* above the cards, so the sort menu opens over them */}
            <div className="page-in relative z-20 grid gap-4">
              <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
                <label className="relative flex h-12 items-center rounded-xl border border-line bg-surface ps-11 transition-[border-color,box-shadow] focus-within:border-teal focus-within:shadow-[0_0_0_4px_rgb(47_149_151/0.14)] lg:w-[340px]">
                  <span className="pointer-events-none absolute start-4 text-muted">
                    <Search />
                  </span>
                  <span className="sr-only">ابحث في المشاريع</span>
                  <input
                    type="search"
                    value={text}
                    onChange={(e) => {
                      setText(e.target.value)
                      choose('q', e.target.value)
                    }}
                    placeholder="ابحث باسم المشروع أو المكان…"
                    className="h-full w-full min-w-0 rounded-[inherit] bg-transparent pe-4 text-[15px] outline-none placeholder:text-[#98a2b3]"
                  />
                </label>

                <div className="flex flex-col gap-3 sm:flex-row sm:items-center lg:ms-auto">
                  {/* status: three equal parts, and a white pill that slides under the chosen one */}
                  <div role="radiogroup" aria-label="حالة المشروع" className="relative grid h-12 grid-cols-3 rounded-xl bg-line/60 p-1 sm:flex-1 lg:w-[324px] lg:flex-none">
                    <span
                      className="absolute inset-y-1 start-1 w-[calc((100%-8px)/3)] rounded-[9px] bg-surface shadow-[0_1px_3px_rgb(33_41_59/0.12)] transition-transform duration-400 ease-swing motion-reduce:transition-none"
                      style={{ transform: `translateX(${-100 * Math.max(0, STATUSES.findIndex((s) => s.id === status))}%)` }}
                      aria-hidden="true"
                    />
                    {STATUSES.map((s) => (
                      <button
                        key={s.id}
                        type="button"
                        role="radio"
                        aria-checked={status === s.id}
                        onClick={() => choose('status', s.id, 'all')}
                        className="relative rounded-[9px] px-2 text-sm font-bold whitespace-nowrap text-muted transition-colors duration-300 hover:text-ink aria-checked:text-ink"
                      >
                        {s.label}
                      </button>
                    ))}
                  </div>

                  <Dropdown label="الترتيب" value={sort} options={SORTS} onChange={(id) => choose('sort', id, 'suggested')} className="sm:w-[230px] sm:flex-none" />
                </div>
              </div>

              {/* the sectors, with how many campaigns each has; a row you swipe on phones */}
              <div ref={chips} role="radiogroup" aria-label="القطاع" className="no-scrollbar -mx-(--gutter) flex gap-2 overflow-x-auto px-(--gutter) md:mx-0 md:flex-wrap md:px-0">
                {[{ name: '', label: 'كل القطاعات', count: campaigns.length }, ...sectors.map((s) => ({ ...s, label: s.name }))].map((s) => {
                  const on = sector === s.name
                  return (
                    <button
                      key={s.label}
                      type="button"
                      role="radio"
                      aria-checked={on}
                      onClick={() => choose('sector', s.name)}
                      className={`${chip} ${on ? 'border-teal-dark bg-teal-dark text-white' : 'border-line bg-surface text-ink hover:border-teal/50 hover:text-teal-dark'}`}
                    >
                      {s.label}
                      <span className={`text-xs tabular-nums ${on ? 'text-white/70' : 'text-muted'}`}>{s.count}</span>
                    </button>
                  )
                })}
              </div>
            </div>

            {/* ── how many ── */}
            <div className="mt-7 mb-5 flex items-center justify-between gap-4 text-sm" aria-live="polite">
              <p className="text-muted">
                {list.length ? (
                  <>
                    {howMany(list.length)}
                  </>
                ) : (
                  'لا نتائج'
                )}
              </p>
              {filtered && (
                <button type="button" onClick={clear} className="font-bold text-teal-dark hover:underline">
                  مسح الاختيارات
                </button>
              )}
            </div>

            {/* ── the campaigns ── */}
            {list.length ? (
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:gap-6 lg:grid-cols-3">
                {list.map((c) => (
                  <CampaignCard key={c.id} campaign={c} />
                ))}
              </div>
            ) : (
              <div className="grid place-items-center rounded-3xl border border-dashed border-line bg-surface px-6 py-16 text-center">
                <span className="tatreez mb-5 block h-[21px] w-[84px]" aria-hidden="true" />
                <p className="text-lg font-extrabold">لا توجد مشاريع تطابق اختيارك</p>
                <p className="mt-1 text-muted">جرّب كلمة أخرى، أو قطاعًا آخر.</p>
                <Button variant="outline" small onClick={clear} className="mt-6">
                  عرض كل المشاريع
                </Button>
              </div>
            )}

          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
