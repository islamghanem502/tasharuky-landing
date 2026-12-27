import { CheckCircle } from '@phosphor-icons/react'
import Button from '@/components/shared/Button'
import { useLocale } from '@/i18n/locale'

// Shown in place of the form once the message is sent
export default function Sent({ onAgain }: { onAgain: () => void }) {
  const { t } = useLocale()
  return (
    <output className="block panel px-6 py-10 text-center">
      <CheckCircle aria-hidden="true" weight="fill" className="mx-auto size-14 text-crimson" />
      <h2 className="mt-3 text-2xl font-bold text-ink">{t.sentTitle}</h2>
      <p className="mt-1 mb-5">{t.sentText}</p>
      <Button variant="quiet" small onClick={onAgain}>
        {t.writeAnother}
      </Button>
    </output>
  )
}
