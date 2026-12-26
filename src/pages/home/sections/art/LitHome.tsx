import { cn } from '@/lib/utils'

type Props = { seen: boolean; className?: string }

// A home in one line and one colour, with a mother and her child in its window. The window lights up once it is seen.
// The people take the colour of the card (`fill-blue`), and the walls stand on its lower edge
export default function LitHome({ seen, className }: Props) {
  return (
    <svg aria-hidden="true" viewBox="0 0 200 180" className={cn('block h-auto', className)}>
      <path d="M12 90L100 14L188 90M34 71V180M166 71V180" fill="none" className="stroke-gold" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      <path
        d="M62 158V116a38 38 0 0 1 76 0V158Z"
        className={cn('fill-gold transition-opacity delay-200 duration-1000 motion-reduce:transition-none', !seen && 'motion-safe:opacity-20')}
      />
      <g className="fill-blue">
        <circle cx="91" cy="112" r="10.5" />
        <path d="M71 158C71 137 78 126 91 126C104 126 111 137 111 158Z" />
        <circle cx="118" cy="129" r="8" />
        <path d="M104 158C104 146 109 140 118 140C127 140 132 146 132 158Z" className="stroke-gold" strokeWidth="2.5" />
      </g>
      <path d="M56 158H144" className="stroke-gold" strokeWidth="6" strokeLinecap="round" />
    </svg>
  )
}
