import { Check } from '@phosphor-icons/react'
import type { PromiseContent } from '@/types/content'
import SectionHeading from '@/components/shared/SectionHeading'
import PhotoPair from './art/PhotoPair'

type Props = { promise: PromiseContent }

// What they commit to, before asking for anything: a heading and one row for each commitment, beside two photos.
// On phones the photos come between the two
export default function OurPromise({ promise }: Props) {
  return (
    <section id="promise" aria-labelledby="promise-title" className="bg-ivory section-y">
      <div className="wrap grid gap-x-16 lg:grid-cols-[42%_minmax(0,1fr)] lg:grid-rows-[1fr_auto_auto_1fr]">
        <SectionHeading id="promise-title" heading={promise} className="lg:col-start-2 lg:row-start-2" />

        <PhotoPair
          photos={promise.photos}
          className="mx-auto mt-6 w-full max-w-[420px] lg:col-start-1 lg:row-span-4 lg:row-start-1 lg:mt-0 lg:max-w-none lg:self-center"
        />

        <ul className="mt-3 divide-y divide-ink/10 lg:col-start-2 lg:row-start-3">
          {promise.list.map((c) => (
            <li key={c.id} className="flex items-center gap-4 py-3.5 lg:py-[18px]">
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
