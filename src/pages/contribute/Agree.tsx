import type { NavLink } from '@/types/content'
import Checkbox from '@/components/form/Checkbox'
import FieldError from '@/components/form/FieldError'
import { usePaths } from '@/hooks/usePaths'
import { useLocale } from '@/i18n/locale'

type Props = { policies: NavLink[]; checked: boolean; onChange: (checked: boolean) => void; error?: string }

// Consent to the terms and the refund policy, each opening in a new tab so the form is not lost
export default function Agree({ policies, checked, onChange, error }: Props) {
  const { t } = useLocale()
  const paths = usePaths()
  const policy = (slug: string) => (
    <a href={paths.policy(slug)} target="_blank" rel="noreferrer" className="font-semibold underline underline-offset-4 hover:text-crimson">
      {policies.find((l) => l.href === `/policies/${slug}`)?.label}
    </a>
  )

  return (
    <div>
      <Checkbox id="agree" checked={checked} onChange={onChange} error={error}>
        {t.agreeTo} {policy('terms')} {t.and} {policy('refund')}
      </Checkbox>
      <FieldError id="agree-error">{error}</FieldError>
    </div>
  )
}
