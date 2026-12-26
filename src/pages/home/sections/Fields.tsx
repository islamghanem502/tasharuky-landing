import type { FieldsContent } from '@/types/content'
import Button from '@/components/shared/Button'
import SectionHeading from '@/components/shared/SectionHeading'
import { usePaths } from '@/hooks/usePaths'
import { cn } from '@/lib/utils'

type Props = { fields: FieldsContent }

// The guide's row of coloured pills, in its own colours
const tones = ['bg-crimson', 'bg-blue', 'bg-gold', 'bg-turquoise']

// What they do: a pill for each field, with a person who rises out of its top
export default function Fields({ fields }: Props) {
  const paths = usePaths()

  return (
    <section id="fields" aria-labelledby="fields-title" className="section-y">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-5">
          <SectionHeading id="fields-title" heading={fields} />
          <Button href={paths.link(fields.cta.href)}>{fields.cta.label}</Button>
        </div>

        <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-3 lg:grid-cols-4 lg:gap-x-8">
          {fields.list.map((f, i) => (
            <li key={f.id} className="text-center">
              <div className="relative mx-auto aspect-[2/3] w-[142px] sm:w-[200px] xl:w-[232px]">
                <span aria-hidden="true" className={cn('absolute inset-x-0 bottom-0 h-[87%] rounded-full', tones[i % tones.length])} />
                {/* cut by the pill's round foot, free above it */}
                <div className="absolute inset-0 overflow-hidden rounded-b-full">
                  <img src={f.photo.src} alt={f.photo.alt} width={640} height={960} loading="lazy" className="size-full object-cover" />
                </div>
              </div>
              <h3 className="mt-3 text-lg font-bold text-blue sm:text-xl">{f.title}</h3>
              <p className="mt-1 text-[15px]/[1.7] text-pretty en:leading-[1.5]">{f.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
