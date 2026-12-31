import { cn } from '@/lib/utils'

// `light`: white, for dark backgrounds
type Props = { title: string; light?: boolean; className?: string }

// Tasharuky logo with the "For Eid" line. The same in both languages.
export default function Logo({ title, light, className }: Props) {
  const file = light ? 'tasharuky-for-eid-white' : 'tasharuky-for-eid'
  return <img src={`/images/brand/${file}.webp`} width={640} height={171} alt={title} className={cn('h-11 w-auto max-w-none', className)} />
}
