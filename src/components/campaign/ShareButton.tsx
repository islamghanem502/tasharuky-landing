import { useState } from 'react'
import { Check, ShareNetwork } from '@phosphor-icons/react'
import { useLocale } from '@/i18n/locale'

// Share the page with the phone's share sheet, or copy its link
export default function ShareButton({ title, label }: { title: string; label?: string }) {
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
      className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full px-3 text-[15px] font-semibold text-ink transition-colors hover:text-crimson"
    >
      <Icon aria-hidden="true" weight="bold" className="size-[18px]" />
      <span aria-live="polite">{copied ? t.copied : (label ?? t.share)}</span>
    </button>
  )
}
