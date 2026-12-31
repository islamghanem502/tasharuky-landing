import { cn } from '@/lib/utils'

const fade = 'h-full w-auto max-w-none transition-opacity duration-300'

type Props = { title: string; light?: boolean; className?: string } // light: for the green bar

// Tasharuky logo with the "For Eid" line. The same in both languages.
export default function Logo({ title, light, className }: Props) {
  return (
    <span className={cn('relative block h-9', className)}>
      <img src="/images/brand/tasharuky-for-eid.webp" width={640} height={171} alt={title} className={cn(fade, light && 'opacity-0')} />
      <img src="/images/brand/tasharuky-for-eid-light.webp" width={640} height={171} alt="" className={cn(fade, 'absolute inset-0', !light && 'opacity-0')} />
    </span>
  )
}
