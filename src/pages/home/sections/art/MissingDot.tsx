import { atharWord } from '@/components/brand/paths'
import { cn } from '@/lib/utils'

type Props = { seen: boolean; className?: string }

// A dot in the curve of the identity's O (a superellipse), around 0 0
const dot = (r: number) => `M0 ${-r}C${0.72 * r} ${-r} ${r} ${-0.72 * r} ${r} 0S${0.72 * r} ${r} 0 ${r}S${-r} ${0.72 * r} ${-r} 0S${-0.72 * r} ${-r} 0 ${-r}Z`

// The word "أثر", one dot short. The missing dot fills in when the button of the card (`group/call`) is pointed at or focused.
// Touch screens have no pointing: there it fills in once the card is seen
export default function MissingDot({ seen, className }: Props) {
  return (
    <svg aria-hidden="true" viewBox="0 -1084 1060 1368" className={cn('block h-auto', className)}>
      <path d={atharWord} className="fill-ivory" />
      <g className="fill-gold">
        <path d={dot(80)} transform="translate(720 -690)" />
        <path d={dot(80)} transform="translate(540 -690)" />
      </g>

      {/* the empty place, then the dot that fills it */}
      <g transform="translate(630 -864)">
        <path d={dot(74)} className="fill-gold/15 stroke-gold" strokeWidth="13" strokeDasharray="33 25" />
        <path
          d={dot(81)}
          className={cn(
            'scale-0 fill-gold transition-[scale] duration-500 ease-soft group-has-[a:focus-visible]/call:scale-100 group-has-[a:hover]/call:scale-100 motion-reduce:transition-none',
            seen && 'pointer-coarse:scale-100 pointer-coarse:delay-1000',
          )}
        />
      </g>
    </svg>
  )
}
