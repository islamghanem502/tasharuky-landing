import { ArrowLeft } from '@phosphor-icons/react'
import type { FieldsContent } from '@/types/content'
import FieldIcon from '@/components/shared/FieldIcon'
import Link from '@/components/shared/Link'
import SectionHeading from '@/components/shared/SectionHeading'
import { usePaths } from '@/hooks/usePaths'

type Props = { fields: FieldsContent }

// What they do, in words only: four fields between thin lines, each one leading to its campaigns. Rows on phones, columns on computers
export default function Fields({ fields }: Props) {
  const paths = usePaths()

  return (
    <section id="fields" aria-labelledby="fields-title" className="section-y">
      <div className="wrap">
        <SectionHeading id="fields-title" heading={fields} />

        <ul className="mt-6 grid lg:mt-8 lg:grid-cols-4">
          {fields.list.map((f) => (
            <li key={f.id} className="border-t border-blue/15 lg:border-s lg:border-t-0 lg:px-7 lg:first:border-s-0 lg:first:ps-0 lg:last:pe-0">
              <Link
                href={paths.campaignsIn(f.id)}
                className="group flex h-full items-center gap-4 rounded-2xl py-4 lg:grid lg:grid-cols-[1fr_auto] lg:content-start lg:py-1"
              >
                <span
                  aria-hidden="true"
                  className="grid size-14 shrink-0 place-items-center rounded-[45%] bg-crimson/[.07] text-crimson transition-colors duration-300 group-hover:bg-crimson group-hover:text-ivory lg:size-16"
                >
                  <FieldIcon id={f.id} className="size-7 lg:size-8" />
                </span>
                <div className="flex-1 lg:col-span-2">
                  <h3 className="text-[17px] font-bold text-ink lg:text-lg">{f.title}</h3>
                  <p className="mt-0.5 text-[15px]/[1.7] text-pretty lg:mt-1.5 en:leading-[1.5]">{f.text}</p>
                </div>
                <ArrowLeft
                  aria-hidden="true"
                  weight="bold"
                  className="size-[18px] shrink-0 text-crimson transition-transform duration-300 group-hover:-translate-x-1 lg:col-start-2 lg:row-start-1 ltr:-scale-x-100 ltr:group-hover:translate-x-1"
                />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
