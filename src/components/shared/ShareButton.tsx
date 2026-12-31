import { useState } from 'react'
import { Check, ShareNetwork } from '@phosphor-icons/react'
import { useLocale } from '@/i18n/locale'
import { cn } from '@/lib/utils'

type Props = {
  label: string
  title: string
  path?: string // page to share, as in the address bar. The current one by default.
  className?: string
}

// Opens the share sheet of the phone, or copies the link
export default function ShareButton({ label, title, path, className }: Props) {
  const { t } = useLocale()
  const [copied, setCopied] = useState(false)

  const share = async () => {
    const url = path ? location.origin + path : location.href
    try {
      if (navigator.share) return await navigator.share({ title, url })
      await navigator.clipboard.writeText(url)
      setCopied(true)
      setTimeout(() => setCopied(false), 2400)
    } catch {
      // the sheet was closed, or the clipboard is not allowed
    }
  }

  const Icon = copied ? Check : ShareNetwork
  return (
    <button
      type="button"
      onClick={share}
      className={cn(
        'inline-flex h-11 cursor-pointer items-center gap-2 rounded-full px-4 text-[15px] font-semibold text-green transition-colors duration-300 hover:text-ink',
        className,
      )}
    >
      <Icon aria-hidden="true" weight="bold" className="size-[18px]" />
      <span aria-live="polite">{copied ? t.copied : label}</span>
    </button>
  )
}
