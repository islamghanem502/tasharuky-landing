import type { ReactNode } from 'react'
import { ArrowUp, Clock, EnvelopeSimple, Globe, MapPin, Phone } from '@phosphor-icons/react'
import type { SiteContent } from '@/types/content'
import SocialLogo from '@/components/brand/SocialLogo'
import LanguageLink from '@/components/layout/LanguageLink'
import { useLocale } from '@/i18n/locale'

type Props = { site: SiteContent }

const heading = 'text-[15px] font-bold text-white sm:text-base'
const link = 'text-white/80 transition-colors hover:text-white'
const year = new Date().getFullYear()

// Footer in clay, apart from the green pages above it
export default function SiteFooter({ site }: Props) {
  const { contact } = site
  const { t } = useLocale()

  return (
    <footer
      id="contact"
      aria-labelledby="contact-title"
      className="bg-clay bg-[radial-gradient(70%_90%_at_90%_0%,color-mix(in_oklab,var(--color-orange)_45%,transparent),transparent_70%),linear-gradient(to_bottom,transparent_30%,var(--color-clay-deep))] text-[14.5px] text-white [&_:focus-visible]:outline-white ltr:bg-[radial-gradient(70%_90%_at_10%_0%,color-mix(in_oklab,var(--color-orange)_45%,transparent),transparent_70%),linear-gradient(to_bottom,transparent_30%,var(--color-clay-deep))]"
    >
      <div className="wrap grid gap-x-10 gap-y-9 pt-12 pb-10 sm:grid-cols-2 sm:pt-14 lg:grid-cols-[1.4fr_0.8fr_1.2fr] lg:pt-16">
        {/* brand */}
        <div className="sm:col-span-2 lg:col-span-1">
          <img src="/images/brand/mark-white.webp" alt={site.name} width={240} height={205} loading="lazy" className="h-14 w-auto sm:h-16" />
          <p className="mt-4 max-w-[26em] leading-relaxed text-white/80">{site.tagline}</p>
          <ul className="mt-5 flex flex-wrap gap-2">
            {site.socials.map((s) => (
              <li key={s.id}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={s.label}
                  title={s.label}
                  className="grid size-10 place-items-center rounded-xl bg-white/12 text-white transition-colors hover:bg-white hover:text-clay"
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
                {t.contributeNow}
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
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/15 py-5 text-[13px] text-white/70">
          <p>
            © <span dir="ltr">{year}</span> {t.rights(site.name)}
          </p>
          <div className="flex items-center gap-5">
            <LanguageLink
              icon={<Globe aria-hidden="true" weight="bold" className="size-3.5" />}
              className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
            />
            <a href="#top" className="inline-flex items-center gap-1.5 transition-colors hover:text-white">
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
    <li className="flex items-start gap-3 text-white/80">
      <span aria-hidden="true" className="mt-0.5 grid size-5 shrink-0 place-items-center text-green-light [&>svg]:size-[18px]">
        {icon}
      </span>
      <span className="min-w-0 break-words">{children}</span>
    </li>
  )
}
