import { useLocale } from '@/i18n/locale'

// What the chosen amount does. Screen readers announce every change.
export default function ImpactLine({ text }: { text?: string }) {
  const { t } = useLocale()
  return (
    <div aria-live="polite" className="empty:hidden">
      {text && (
        <p className="rounded-2xl bg-ivory px-4 py-3 text-[15px]/[1.7]">
          <b className="font-semibold text-crimson">{t.yourImpact}: </b>
          {text}
        </p>
      )}
    </div>
  )
}
