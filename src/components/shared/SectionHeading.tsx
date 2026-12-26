import type { Heading } from '@/types/content'
import { cn } from '@/lib/utils'

type Props = { id: string; heading: Heading; dark?: boolean; center?: boolean; className?: string }

// Heading of a section, the same everywhere: small line, title with its last words in the accent colour, text.
// When the title needs two lines, it breaks before those words
export default function SectionHeading({ id, heading, dark, center, className }: Props) {
  return (
    <div className={cn(center && 'text-center', className)}>
      <p className={cn(center && 'justify-center', 'flex items-center gap-2.5 text-[15px] font-semibold', dark ? 'text-ivory/85' : 'text-blue')}>
        <span aria-hidden="true" className="h-3 w-7 rounded-full border-2 border-gold" />
        {heading.lead}
      </p>
      <h2
        id={id}
        className={cn('mt-2.5 text-[clamp(1.75rem,3.2vw,2.75rem)] leading-[1.35] font-bold text-balance en:leading-[1.12]', dark ? 'text-ivory' : 'text-blue')}
      >
        <span className="rtl:inline-block">{heading.title}</span>{' '}
        <span className={cn('inline-block', dark ? 'text-gold' : 'text-crimson')}>{heading.accent}</span>
      </h2>
      <p className={cn(center && 'mx-auto', 'mt-3 max-w-[40em] text-base/[1.8] en:leading-[1.65]', dark ? 'text-ivory/80' : 'text-charcoal')}>{heading.text}</p>
    </div>
  )
}
