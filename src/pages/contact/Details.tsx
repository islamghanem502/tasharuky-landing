import type { ReactNode } from 'react'
import type { Icon } from '@phosphor-icons/react'
import { Clock, EnvelopeSimple, MapPin, Phone } from '@phosphor-icons/react'
import type { SiteContent } from '@/types/content'
import Link from '@/components/shared/Link'
import WhatsAppLogo from '@/components/shared/WhatsAppLogo'
import { useLocale } from '@/i18n/locale'

// The organization's details, beside the form
export default function Details({ contact }: { contact: SiteContent['contact'] }) {
  const { t } = useLocale()
  const { whatsapp, phone, email, address, hours } = contact

  return (
    <aside aria-label={t.contactDetails} className="panel p-5 sm:p-6">
      <h2 className="text-lg font-bold text-ink">{t.contactDetails}</h2>
      <Link
        href={whatsapp.href}
        className="mt-3 mb-4 flex h-12 items-center justify-center gap-2.5 rounded-full bg-ink font-semibold text-ivory transition-colors duration-300 hover:bg-crimson"
      >
        <WhatsAppLogo className="size-7" />
        {whatsapp.label}
      </Link>
      <ul className="grid gap-3">
        <Row icon={Phone}>
          <Link href={phone.href} aria-label={`${t.callUs}: ${phone.label}`} className="hover:text-crimson">
            <span dir="ltr">{phone.label}</span>
          </Link>
        </Row>
        <Row icon={EnvelopeSimple}>
          <Link href={email.href} className="hover:text-crimson">
            <span dir="ltr">{email.label}</span>
          </Link>
        </Row>
        <Row icon={MapPin}>{address}</Row>
        <Row icon={Clock}>{hours}</Row>
      </ul>
    </aside>
  )
}

function Row({ icon: RowIcon, children }: { icon: Icon; children: ReactNode }) {
  return (
    <li className="flex items-start gap-3">
      <RowIcon aria-hidden="true" className="mt-1 size-5 shrink-0 text-crimson" />
      <span className="min-w-0 break-words">{children}</span>
    </li>
  )
}
