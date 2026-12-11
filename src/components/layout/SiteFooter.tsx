import type { ReactNode } from 'react'
import { ArrowUp, Clock, EnvelopeSimple, Globe, MapPin, Phone } from '@phosphor-icons/react'
import type { SiteContent } from '@/types/content'
import SocialLogo from '@/components/brand/SocialLogo'
import LanguageLink from '@/components/layout/LanguageLink'
import { useLocale } from '@/i18n/locale'

type Props = { site: SiteContent }

const heading = 'font-display text-[15px] font-bold text-forest sm:text-base'
const link = 'text-ink/70 transition-colors hover:text-forest'
const year = new Date().getFullYear()

// Footer on cream; grass and cream hills rise out of the green goal section above
export default function SiteFooter({ site }: Props) {
  const { contact } = site
  const { t } = useLocale()

  return (
    <footer id="contact" aria-labelledby="contact-title" className="relative isolate bg-cream text-[14.5px] text-ink">
      <Hills />
      <div aria-hidden="true" className="grain absolute inset-0 -z-10 opacity-60" />

      <div className="wrap grid gap-x-10 gap-y-9 pt-6 pb-10 sm:grid-cols-2 sm:pt-8 lg:grid-cols-[1.4fr_0.8fr_1.2fr] lg:pt-10">
        {/* brand */}
        <div className="sm:col-span-2 lg:col-span-1">
          <img src="/images/brand/mark.webp" alt={site.name} width={470} height={402} loading="lazy" className="h-14 w-auto sm:h-16" />
          <p className="mt-4 max-w-[26em] leading-relaxed text-ink/70">{site.tagline}</p>
          <ul className="mt-5 flex flex-wrap gap-2">
            {site.socials.map((s) => (
              <li key={s.id}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={s.label}
                  title={s.label}
                  className="grid size-10 place-items-center rounded-xl bg-white text-forest shadow-[0_1px_2px_rgb(7_58_47/0.08),0_8px_16px_-10px_rgb(7_58_47/0.4)] transition-colors hover:bg-forest hover:text-white"
                >
                  <SocialLogo id={s.id} mono className="size-[18px]" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* links */}
        <nav aria-label={t.siteLinks}>
          <h2 className={heading}>{t.links}</h2>
          <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5 sm:grid-cols-1">
            {site.nav
              .filter((l) => l.href !== '#contact')
              .map((l) => (
                <li key={l.href}>
                  <a href={l.href} className={link}>
                    {l.label}
                  </a>
                </li>
              ))}
            <li>
              <a href={site.donateHref} className={link}>
                {t.donateNow}
              </a>
            </li>
          </ul>
        </nav>

        {/* contact */}
        <div>
          <h2 id="contact-title" className={heading}>
            {t.contactUs}
          </h2>
          <ul className="mt-4 grid gap-3">
            <Row icon={<Phone />}>
              <a href={`tel:${contact.phone}`} dir="ltr" className={link}>
                {contact.phone}
              </a>
            </Row>
            <Row icon={<SocialLogo id="whatsapp" mono />}>
              <a href={contact.whatsapp} target="_blank" rel="noreferrer" className={link}>
                {t.messageWhatsapp}
              </a>
            </Row>
            <Row icon={<EnvelopeSimple />}>
              <a href={`mailto:${contact.email}`} className={link}>
                {contact.email}
              </a>
            </Row>
            <Row icon={<MapPin />}>{contact.address}</Row>
            <Row icon={<Clock />}>{contact.hours}</Row>
          </ul>
        </div>
      </div>

      <div className="wrap">
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line py-5 text-[13px] text-muted">
          <p>
            © <span dir="ltr">{year}</span> {t.rights(site.name)}
          </p>
          <div className="flex items-center gap-5">
            <LanguageLink
              icon={<Globe aria-hidden="true" weight="bold" className="size-3.5" />}
              className="inline-flex items-center gap-1.5 transition-colors hover:text-forest"
            />
            <a href="#top" className="inline-flex items-center gap-1.5 transition-colors hover:text-forest">
              {t.backToTop}
              <ArrowUp aria-hidden="true" weight="bold" className="size-3.5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}

function Row({ icon, children }: { icon: ReactNode; children: ReactNode }) {
  return (
    <li className="flex items-start gap-3 text-ink/70">
      <span aria-hidden="true" className="mt-0.5 grid size-5 shrink-0 place-items-center text-rust [&>svg]:size-[18px]">
        {icon}
      </span>
      <span className="min-w-0 break-words">{children}</span>
    </li>
  )
}

// Grass and cream hills over the green above
function Hills() {
  return (
    <div aria-hidden="true" className="relative h-14 bg-forest sm:h-20 lg:h-28">
      <svg viewBox="0 0 1440 112" preserveAspectRatio="none" className="absolute inset-0 size-full">
        <path d="M0 50C240 22 560 8 900 18C1140 25 1320 40 1440 46V112H0Z" className="fill-grass" />
        <path d="M0 78C320 66 660 70 980 88C1180 99 1340 104 1440 100V112H0Z" className="fill-cream" />
      </svg>
      <div className="grain absolute inset-0 opacity-70" />
    </div>
  )
}
