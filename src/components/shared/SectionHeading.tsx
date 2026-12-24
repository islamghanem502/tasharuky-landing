import type { Heading } from '@/types/content'
import { cn } from '@/lib/utils'

type Props = { id: string; heading: Heading; dark?: boolean; className?: string }

// Heading of a section, the same everywhere: small line, title with its last words in the accent colour, text
export default function SectionHeading({ id, heading, dark, className }: Props) {
  return (
    <div className={className}>
      <p className={cn('flex items-center gap-2.5 text-[15px] font-semibold', dark ? 'text-ivory/85' : 'text-blue')}>
        <span aria-hidden="true" className="h-3 w-7 rounded-full border-2 border-gold" />
        {heading.lead}
      </p>
      <h2
        id={id}
        className={cn('mt-4 text-[clamp(2rem,4.4vw,3.5rem)] leading-[1.35] font-bold text-balance en:leading-[1.12]', dark ? 'text-ivory' : 'text-blue')}
      >
        {heading.title} <span className={dark ? 'text-gold' : 'text-crimson'}>{heading.accent}</span>
      </h2>
      <p className={cn('mt-4 max-w-[34em] text-base/[1.85] sm:text-[17px]/[1.85] en:leading-[1.65]', dark ? 'text-ivory/80' : 'text-charcoal')}>
        {heading.text}
      </p>
    </div>
  )
}
