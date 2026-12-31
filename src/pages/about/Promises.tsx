import { Check } from '@phosphor-icons/react'
import type { AboutPageContent } from '@/types/content'

type Props = { content: AboutPageContent['promises'] }

export default function Promises({ content }: Props) {
  const { title, list } = content

  return (
    <section aria-labelledby="promises-title" className="bg-shade section-y">
      <div className="wrap">
        <h2 id="promises-title" className="text-[clamp(1.5625rem,2.9vw,2.25rem)] leading-[1.35] font-bold text-green en:leading-[1.15]">
          {title}
        </h2>
        <ul className="mt-6 grid gap-x-12 gap-y-7 sm:grid-cols-2">
          {list.map(({ title, text }) => (
            <li key={title} className="flex gap-4">
              <span aria-hidden="true" className="grid size-10 shrink-0 place-items-center rounded-full bg-yellow text-ink">
                <Check weight="bold" className="size-5" />
              </span>
              <div>
                <h3 className="text-xl/relaxed font-bold text-ink">{title}</h3>
                <p className="text-base/[1.8] text-pretty text-ink/80 en:leading-[1.65]">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
