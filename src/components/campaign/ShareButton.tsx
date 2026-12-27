import { useState } from 'react'
import { Check, ShareNetwork } from '@phosphor-icons/react'
import { useLocale } from '@/i18n/locale'
import { cn } from '@/lib/utils'

// Share the page with the phone's share sheet, or copy its link
export default function ShareButton({ title, label, dark }: { title: string; label?: string; dark?: boolean }) {
  const { t } = useLocale()
  const [copied, setCopied] = useState(false)

  const share = async () => {
    const url = location.href
    try {
      if (navigator.share) return await navigator.share({ title, url })
      await navigator.clipboard.writeText(url)
      setCopied(true)
      setTimeout(() => setCopied(false), 2400)
    } catch {
      // closed the share sheet, or no clipboard access: nothing to do
    }
  }

  const Icon = copied ? Check : ShareNetwork
  return (
    <button
      type="button"
      onClick={share}
      className={cn(
        'inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full px-3 text-[15px] font-semibold transition-colors',
        dark ? 'text-ivory hover:text-gold' : 'text-ink hover:text-crimson',
      )}
    >
      <Icon aria-hidden="true" weight="bold" className="size-[18px]" />
      <span aria-live="polite">{copied ? t.copied : (label ?? t.share)}</span>
    </button>
  )
}
