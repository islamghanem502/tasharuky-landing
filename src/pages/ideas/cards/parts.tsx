import { ArrowLeft } from '@phosphor-icons/react'
import type { Campaign } from '@/types/content'
import { cn } from '@/lib/utils'

// What every idea shows: a short name and one line, in place of the long title and its description
export type CardProps = { campaign: Campaign; name: string; line: string }

// The gold arrow. The whole card is the link, so this is only its sign.
export function Go({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        'grid size-11 shrink-0 place-items-center rounded-full bg-gold text-ink transition-colors duration-300 group-hover:bg-crimson group-hover:text-ivory',
        className,
      )}
    >
      <ArrowLeft weight="bold" className="size-[18px]" />
    </span>
  )
}
