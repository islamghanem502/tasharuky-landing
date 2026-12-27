import { cn } from '@/lib/utils'

// Small line above a title, led by the outlined pill of the brand pattern
export default function Eyebrow({ children, dark }: { children: string; dark?: boolean }) {
  return (
    <p className={cn('flex items-center gap-2.5 text-[15px] font-semibold', dark ? 'text-ivory/85' : 'text-charcoal')}>
      <span aria-hidden="true" className="h-3 w-7 shrink-0 rounded-full border-2 border-gold" />
      {children}
    </p>
  )
}
