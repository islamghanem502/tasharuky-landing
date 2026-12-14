import type { Dua as DuaContent } from '@/types/content'
import Star from '@/components/brand/Star'

type Props = { dua: DuaContent }

// The verse we say with each gift, large and quiet, over a faint star rosette.
// The English page shows the Arabic first, then its meaning.
export default function Dua({ dua }: Props) {
  return (
    <section aria-labelledby="dua-title" className="bg-paper pt-4 pb-16 sm:pt-6 sm:pb-24 lg:pb-28">
      <figure className="wrap relative isolate max-w-[920px] py-6 text-center sm:py-10">
        <Star rosette className="absolute top-1/2 left-1/2 -z-10 size-[min(400px,94vw)] -translate-x-1/2 -translate-y-1/2 text-forest/[.09]" />

        <h2 id="dua-title" className="flex items-center justify-center gap-3 text-[13px] font-bold text-clay sm:text-[15px]">
          <span aria-hidden="true" className="h-px w-14 bg-clay/35 max-sm:hidden" />
          <Star className="size-3.5 shrink-0 text-orange" />
          <span className="text-balance">{dua.label}</span>
          <Star className="size-3.5 shrink-0 text-orange" />
          <span aria-hidden="true" className="h-px w-14 bg-clay/35 max-sm:hidden" />
        </h2>

        <blockquote lang="ar" dir="rtl" className="mt-5 sm:mt-7">
          <p className="font-naskh text-[clamp(1.55rem,6.6vw,3.5rem)] leading-[1.75] font-bold text-balance text-forest">{dua.text}</p>
        </blockquote>
        {dua.meaning && <p className="mx-auto mt-3 max-w-[34em] text-[15px] text-balance text-ink/75 sm:text-lg">{dua.meaning}</p>}
        <figcaption className="mt-3 text-[13px] font-medium text-muted sm:mt-4 sm:text-sm">{dua.source}</figcaption>
      </figure>
    </section>
  )
}
