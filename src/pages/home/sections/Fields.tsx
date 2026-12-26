import type { Icon } from '@phosphor-icons/react'
import { BowlFood, FirstAidKit, MoonStars, UsersThree } from '@phosphor-icons/react'
import type { Field, FieldsContent } from '@/types/content'
import Button from '@/components/shared/Button'
import SectionHeading from '@/components/shared/SectionHeading'
import { usePaths } from '@/hooks/usePaths'

type Props = { fields: FieldsContent }

const icons: Record<Field['id'], Icon> = { food: BowlFood, relief: FirstAidKit, family: UsersThree, seasonal: MoonStars }

// What they do, in words only: four fields between thin lines, rows on phones and columns on computers
export default function Fields({ fields }: Props) {
  const paths = usePaths()

  return (
    <section id="fields" aria-labelledby="fields-title" className="section-y">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-5">
          <SectionHeading id="fields-title" heading={fields} />
          <Button href={paths.link(fields.cta.href)}>{fields.cta.label}</Button>
        </div>

        <ul className="mt-6 grid lg:mt-8 lg:grid-cols-4">
          {fields.list.map((f) => {
            const FieldIcon = icons[f.id]
            return (
              <li
                key={f.id}
                className="flex items-center gap-4 border-t border-blue/15 py-4 lg:block lg:border-s lg:border-t-0 lg:px-7 lg:py-1 lg:first:border-s-0 lg:first:ps-0 lg:last:pe-0"
              >
                <span aria-hidden="true" className="grid size-14 shrink-0 place-items-center rounded-[45%] bg-crimson/[.07] text-crimson lg:size-16">
                  <FieldIcon className="size-7 lg:size-8" />
                </span>
                <div className="lg:mt-4">
                  <h3 className="text-[17px] font-bold text-ink lg:text-lg">{f.title}</h3>
                  <p className="mt-0.5 text-[15px]/[1.7] text-pretty lg:mt-1.5 en:leading-[1.5]">{f.text}</p>
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
