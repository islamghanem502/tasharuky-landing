import { fingerprint, wordmark } from '@/components/brand/paths'
import { cn } from '@/lib/utils'

// `light`: one colour, for dark or coloured backgrounds. Otherwise crimson symbol and blue wordmark.
type Props = { title: string; light?: boolean; className?: string }

// Horizontal lockup from the brand guide: symbol, then the name in Arabic and English.
// The guide has one lockup for both languages, so it is never mirrored.
export default function Logo({ title, light, className }: Props) {
  const color = (brand: string) => cn('transition-colors duration-300', light ? 'fill-ivory' : brand)
  return (
    <svg viewBox="0 0 386 102" role="img" aria-label={title} className={cn('h-11 w-auto', className)}>
      <g className={color('fill-crimson')}>
        {fingerprint.map((d) => (
          <path key={d} d={d} />
        ))}
      </g>
      <g className={color('fill-blue')}>
        <path d={wordmark.ar} />
        <path d={wordmark.en} />
      </g>
    </svg>
  )
}
