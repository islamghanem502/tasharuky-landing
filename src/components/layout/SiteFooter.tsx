import type { ReactNode } from 'react'
import { ArrowUp, Clock, EnvelopeSimple, Globe, MapPin, Phone } from '@phosphor-icons/react'
import type { SiteContent } from '@/types/content'
import SocialLogo from '@/components/brand/SocialLogo'
import Underline from '@/components/brand/Underline'
import WhatsappIcon from '@/components/brand/WhatsappIcon'
import LanguageLink from '@/components/layout/LanguageLink'
import { usePaths } from '@/hooks/usePaths'
import { useLocale } from '@/i18n/locale'
import Link from '@/components/shared/Link'

// current: the nav link this page stands for, off the home page
type Props = { site: SiteContent; current?: string }

const heading = 'text-[15px] font-bold text-white sm:text-base'
const link = 'text-white/75 transition-colors hover:text-white'
const pill = 'inline-flex h-12 items-center justify-center gap-3 rounded-full font-bold whitespace-nowrap transition-colors duration-300 sm:h-14 sm:text-[17px]'
const year = new Date().getFullYear()

// Footer in the brand green, rounded off the white above it. Opens with a contact strip:
// the nav's contact link lands here.
export default function SiteFooter({ site, current }: Props) {
  const { contact } = site
  const { t } = useLocale()
  const paths = usePaths()
  const to = (href: string) => paths.link(href, current)

  return (
    <footer
      id="contact"
      aria-labelledby="contact-title"
      className="sheet overflow-hidden bg-forest text-[14.5px] text-white [&_:focus-visible]:outline-green-light"
    >
      {/* faint drops, a soft light from the top corner */}
      <span aria-hidden="true" className="absolute inset-0 -z-10 bg-drops-light [mask-image:linear-gradient(to_bottom,black,transparent_75%)]" />
      <span
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(55%_70%_at_100%_0%,color-mix(in_oklab,var(--color-green)_30%,transparent),transparent_70%)] ltr:bg-[radial-gradient(55%_70%_at_0%_0%,color-mix(in_oklab,var(--color-green)_30%,transparent),transparent_70%)]"
      />

      <div className="wrap">
        {/* contact strip */}
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-7 border-b border-white/12 pt-12 pb-10 sm:pt-14 lg:pt-16 lg:pb-12">
          <div>
            <p className="eyebrow [--eyebrow:var(--color-green-light)]">{t.contactUs}</p>
            <h2 id="contact-title" className="section-title mt-2 [--title:var(--color-white)]">
              {contact.title} <Underline className="fill-green-light">{contact.accent}</Underline>
            </h2>
          </div>

          <div className="flex flex-wrap gap-3 max-sm:w-full">
            <a
              href={contact.whatsapp}
              target="_blank"
              rel="noreferrer"
              className={`${pill} bg-white ps-1.5 pe-6 text-ink hover:bg-green-pale max-sm:grow sm:ps-2 sm:pe-7`}
            >
              <span aria-hidden="true" className="grid size-9 place-items-center rounded-full bg-whatsapp text-white sm:size-10">
                <WhatsappIcon className="size-5" />
              </span>
              {t.messageWhatsapp}
            </a>
            <a
              href={`tel:${contact.phone}`}
              aria-label={`${t.callUs}: ${contact.phone}`}
              className={`${pill} px-6 ring-2 ring-white/25 ring-inset hover:bg-white/[.06] hover:ring-white/50 max-sm:grow sm:px-7`}
            >
              <Phone aria-hidden="true" weight="bold" className="size-5 text-green-light" />
              <span dir="ltr">{contact.phone}</span>
            </a>
          </div>
        </div>

        <div className="grid gap-x-10 gap-y-10 py-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_1fr_1.2fr] lg:py-14">
          {/* brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <img src="/images/brand/mark-white.webp" alt={site.name} width={240} height={205} loading="lazy" className="h-14 w-auto sm:h-16" />
            <p className="mt-4 max-w-[26em] leading-relaxed text-white/75">{site.tagline}</p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {site.socials.map((s) => (
                <li key={s.id}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={s.label}
                    title={s.label}
                    className="grid size-10 place-items-center rounded-full bg-white/10 text-white transition-colors hover:bg-white hover:text-ink"
                  >
                    <SocialLogo id={s.id} mono className="size-[18px]" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* links */}
          <nav aria-label={t.siteLinks}>
            <h3 className={heading}>{t.links}</h3>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-1">
              {site.nav
                .flatMap((item) => (item.expand && item.children ? item.children : [{ label: item.label, href: item.href ?? item.children?.[0]?.href }])) // a group links to its first page
                .filter((l): l is { label: string; href: string } => !!l.href)
                .map((l) => (
                  <li key={l.href}>
                    <Link href={to(l.href)} className={link}>
                      {l.label}
                    </Link>
                  </li>
                ))}
              <li>
                <Link href={to(site.donateHref)} className="font-semibold text-green-light transition-colors hover:text-white">
                  {t.contributeNow}
                </Link>
              </li>
            </ul>
          </nav>

          {/* policies */}
          <nav aria-label={t.policies}>
            <h3 className={heading}>{t.policies}</h3>
            <ul className="mt-4 grid gap-3">
              {site.legal.map((l) => (
                <li key={l.href}>
                  <Link href={to(l.href)} className={link}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* details */}
          <div>
            <h3 className={heading}>{t.contactDetails}</h3>
            <ul className="mt-4 grid gap-3.5">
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
      </div>

      <div className="wrap">
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/12 py-5 text-[13px] text-white/60">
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
    <li className="flex items-start gap-3 text-white/75">
      <span aria-hidden="true" className="mt-0.5 grid size-5 shrink-0 place-items-center text-green-light [&>svg]:size-[18px]">
        {icon}
      </span>
      <span className="min-w-0 break-words">{children}</span>
    </li>
  )
}
