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

  return (
    <button type="button" onClick={share} className="inline-flex items-center gap-2 text-[14px] font-semibold text-muted transition-colors hover:text-ink">
      {copied ? (
        <Check aria-hidden="true" weight="bold" className="size-[18px] text-green-ink" />
      ) : (
        <ShareNetwork aria-hidden="true" weight="bold" className="size-[18px]" />
      )}
      {label ?? t.share}
      <output className="sr-only">{copied ? t.copied : ''}</output>
    </button>
  )
}
