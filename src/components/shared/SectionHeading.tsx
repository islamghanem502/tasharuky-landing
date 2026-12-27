import type { Heading } from '@/types/content'
import Eyebrow from '@/components/shared/Eyebrow'
import { cn } from '@/lib/utils'

type Props = { id: string; heading: Heading; dark?: boolean; className?: string }

// Section heading: small line, title with its last words in crimson, and text
export default function SectionHeading({ id, heading, dark, className }: Props) {
  return (
    <div className={className}>
      <Eyebrow dark={dark}>{heading.lead}</Eyebrow>
      <h2
        id={id}
        className={cn(
          'mt-2.5 text-[clamp(1.5625rem,2.9vw,2.25rem)] leading-[1.35] font-bold text-balance en:leading-[1.12]',
          dark ? 'text-ivory' : 'text-blue',
        )}
      >
        <span className="rtl:inline-block">{heading.title}</span>{' '}
        <span className={cn('inline-block', dark ? 'text-gold' : 'text-crimson')}>{heading.accent}</span>
      </h2>
      <p className={cn('mt-3 max-w-[44em] text-base/[1.8] text-pretty en:leading-[1.65]', dark ? 'text-ivory/80' : 'text-charcoal')}>{heading.text}</p>
    </div>
  )
}
