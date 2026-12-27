import { largePrint } from '@/components/brand/paths'
import { cn } from '@/lib/utils'

// Large fingerprint, used as a background. Colour via fill-*.
export default function LargePrint({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 295 295" className={cn('block', className)}>
      {largePrint.map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  )
}
