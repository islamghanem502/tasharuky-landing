import type { ReactNode } from 'react'
import type { Cta } from '@/types/content'

type Props = { cta: Cta; children: ReactNode }

// A small call at the foot of a page: what to do next, and its buttons
export default function CtaCard({ cta, children }: Props) {
  return (
    <div className="mx-auto mt-10 flex max-w-[860px] flex-wrap items-center justify-between gap-x-8 gap-y-5 o-corners-26 bg-crimson px-6 py-6 text-ivory [--focus:var(--color-gold)] sm:px-8 md:mt-12">
      <div className="max-w-[30em] grow basis-72">
        <h2 className="text-xl/[1.5] font-bold sm:text-[22px]/[1.5]">{cta.title}</h2>
        <p className="mt-1 text-[15px]/[1.75] text-pretty text-ivory/90">{cta.text}</p>
      </div>
      <div className="flex flex-wrap gap-3">{children}</div>
    </div>
  )
}
