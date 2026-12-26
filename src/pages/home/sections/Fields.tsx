import type { FieldsContent } from '@/types/content'
import Button from '@/components/shared/Button'
import SectionHeading from '@/components/shared/SectionHeading'
import { usePaths } from '@/hooks/usePaths'

type Props = { fields: FieldsContent }

// What they do: the four fields in a row, under the words and the way to give. Its picture is still to come
export default function Fields({ fields }: Props) {
  const paths = usePaths()

  return (
    <section id="fields" aria-labelledby="fields-title" className="section-y">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-5">
          <SectionHeading id="fields-title" heading={fields} />
          <Button href={paths.link(fields.cta.href)}>{fields.cta.label}</Button>
        </div>

        <ul className="mt-7 grid grid-cols-2 gap-x-6 gap-y-6 lg:grid-cols-4 lg:gap-x-8">
          {fields.list.map((f) => (
            <li key={f.id} className="border-t-2 border-crimson pt-4">
              <h3 className="text-lg font-bold text-blue sm:text-xl">{f.title}</h3>
              <p className="mt-1 text-[15px]/[1.7] text-pretty en:leading-[1.5]">{f.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
