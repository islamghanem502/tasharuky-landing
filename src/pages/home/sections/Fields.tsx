import type { FieldsContent } from '@/types/content'
import Button from '@/components/shared/Button'
import SectionHeading from '@/components/shared/SectionHeading'
import { usePaths } from '@/hooks/usePaths'

type Props = { fields: FieldsContent }

// What they do, in two halves: the logo's print as a crimson land with people on it, beside the four fields and the way to give.
// The picture stands on plain white and multiplies onto the page, so it has no frame and no edges
export default function Fields({ fields }: Props) {
  const paths = usePaths()

  return (
    <section id="fields" aria-labelledby="fields-title" className="section-y overflow-hidden">
      {/* phones: words, button, picture, then the fields, so the way to give stays on the first screen */}
      <div className="wrap grid gap-x-10 lg:grid-cols-[7fr_5fr] lg:grid-rows-[1fr_auto_auto_auto_1fr]">
        <SectionHeading id="fields-title" heading={fields} className="lg:col-start-2 lg:row-start-2" />

        <Button href={paths.link(fields.cta.href)} className="mt-6 justify-self-start lg:col-start-2 lg:row-start-4">
          {fields.cta.label}
        </Button>

        <img
          src={fields.photo.src}
          alt={fields.photo.alt}
          width={1240}
          height={992}
          loading="lazy"
          className="mx-auto mt-5 h-auto w-full max-w-[560px] mix-blend-multiply lg:col-start-1 lg:row-span-5 lg:row-start-1 lg:mt-0 lg:max-w-none lg:self-center"
        />

        <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-5 lg:col-start-2 lg:row-start-3 lg:mt-6">
          {fields.list.map((f) => (
            <li key={f.id} className="border-t-2 border-crimson pt-3">
              <h3 className="font-bold text-blue sm:text-lg">{f.title}</h3>
              <p className="mt-1 text-[15px]/[1.7] text-pretty en:leading-[1.5]">{f.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
