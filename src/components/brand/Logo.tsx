import { cn } from '@/lib/utils'

type Props = { title: string; className?: string }

// Tasharuky logo with the "For Eid" line. The same in both languages.
export default function Logo({ title, className }: Props) {
  return <img src="/images/brand/tasharuky-for-eid.webp" width={640} height={171} alt={title} className={cn('h-9 w-auto max-w-none', className)} />
}
