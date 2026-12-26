import { Check } from '@phosphor-icons/react'
import type { PromiseContent } from '@/types/content'
import SectionHeading from '@/components/shared/SectionHeading'

type Props = { promise: PromiseContent }

// What they commit to, before asking for anything: a heading, and one row for each commitment
export default function OurPromise({ promise }: Props) {
  return (
    <section id="promise" aria-labelledby="promise-title" className="bg-ivory section-y">
      <div className="wrap grid gap-4 lg:grid-cols-[1fr_1.15fr] lg:items-center lg:gap-16">
        <SectionHeading id="promise-title" heading={promise} />

        <ul className="divide-y divide-ink/10">
          {promise.list.map((c) => (
            <li key={c.id} className="flex items-center gap-4 py-4 lg:py-[18px]">
              <span aria-hidden="true" className="grid size-11 shrink-0 place-items-center o-corners-full bg-crimson text-ivory">
                <Check weight="bold" className="size-5" />
              </span>
              <div>
                <h3 className="text-[17px] font-bold text-ink lg:text-lg">{c.title}</h3>
                <p className="mt-0.5 text-[15px]/[1.7] text-pretty en:leading-[1.5]">{c.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
