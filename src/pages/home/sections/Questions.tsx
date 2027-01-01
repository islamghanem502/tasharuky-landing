import { Plus } from '@phosphor-icons/react'
import Button from '@/components/shared/Button'
import Link from '@/components/shared/Link'
import type { QuestionsContent } from '@/types/content'

type Props = { content: QuestionsContent }

// Short questions. One is open at a time.
export default function Questions({ content }: Props) {
  const { title, list, contact } = content

  return (
    <section id="questions" aria-labelledby="questions-title" className="section-y">
      <div className="wrap grid items-start gap-x-[clamp(2rem,6vw,5.5rem)] gap-y-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:grid-rows-[auto_1fr] lg:gap-y-3">
        <h2 id="questions-title" className="text-[clamp(1.5625rem,2.9vw,2.25rem)] leading-[1.35] font-bold text-balance text-green en:leading-[1.15]">
          {title}
        </h2>

        <div className="divide-y divide-line border-y border-line lg:col-start-2 lg:row-span-2 lg:row-start-1">
          {list.map(({ question, answer, more }, i) => (
            <details key={question} name="questions" open={i === 0} className="group/question">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-lg/snug font-bold text-ink transition-colors hover:text-green [&::-webkit-details-marker]:hidden">
                {question}
                <span
                  aria-hidden="true"
                  className="grid size-9 shrink-0 place-items-center rounded-full bg-ink/6 text-green transition-[background-color,color,rotate] duration-300 group-open/question:rotate-45 group-open/question:bg-yellow group-open/question:text-ink"
                >
                  <Plus weight="bold" className="size-4" />
                </span>
              </summary>
              <p className="max-w-[36rem] pe-12 pb-5 text-base/[1.85] text-pretty text-ink/80 en:leading-[1.65]">
                {answer}
                {more && (
                  <>
                    {' '}
                    <Link href={more.href} className="font-semibold whitespace-nowrap text-green underline underline-offset-4 hover:text-ink">
                      {more.label}
                    </Link>
                  </>
                )}
              </p>
            </details>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 lg:block">
          <p className="text-[17px]/[1.9] text-ink/80 en:leading-[1.7]">{contact.text}</p>
          <Button href={contact.more.href} variant="quiet" className="h-12 lg:mt-4">
            {contact.more.label}
          </Button>
        </div>
      </div>
    </section>
  )
}
