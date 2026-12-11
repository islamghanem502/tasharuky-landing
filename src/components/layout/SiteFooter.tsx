import type { ReactNode } from 'react'
import { ArrowUp, Clock, EnvelopeSimple, MapPin, Phone } from '@phosphor-icons/react'
import type { SiteContent } from '@/types/content'
import EarthBand from '@/components/brand/EarthBand'
import SocialLogo from '@/components/brand/SocialLogo'

type Props = { site: SiteContent }

const heading = 'font-display text-[15px] font-bold text-white sm:text-base'
const link = 'text-white/70 transition-colors hover:text-white'
const year = new Date().getFullYear()

// Footer: brand, links, contact. The earth band closes the page as it opens it.
export default function SiteFooter({ site }: Props) {
  const { contact } = site

  return (
    <footer id="contact" aria-labelledby="contact-title" className="relative isolate bg-forest-deep text-[14.5px] text-white">
      <EarthBand />
      <div aria-hidden="true" className="grain absolute inset-0 -z-10" />

      <div className="wrap grid gap-x-10 gap-y-9 pt-12 pb-10 sm:grid-cols-2 sm:pt-14 lg:grid-cols-[1.4fr_0.8fr_1.2fr] lg:pt-16">
        {/* brand */}
        <div className="sm:col-span-2 lg:col-span-1">
          <img src="/images/brand/mark.webp" alt={site.name} width={470} height={402} loading="lazy" className="h-14 w-auto brightness-0 invert sm:h-16" />
          <p className="mt-4 max-w-[26em] leading-relaxed text-white/70">{site.tagline}</p>
          <ul className="mt-5 flex flex-wrap gap-2">
            {site.socials.map((s) => (
              <li key={s.id}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={s.label}
                  title={s.label}
                  className="grid size-10 place-items-center rounded-xl bg-white/[.07] text-white/80 ring-1 ring-white/10 transition-colors hover:bg-white hover:text-forest-deep"
                >
                  <SocialLogo id={s.id} mono className="size-[18px]" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* links */}
        <nav aria-label="روابط الموقع">
          <h2 className={heading}>روابط</h2>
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
                تبرّع الآن
              </a>
            </li>
          </ul>
        </nav>

        {/* contact */}
        <div>
          <h2 id="contact-title" className={heading}>
            تواصل معنا
          </h2>
          <ul className="mt-4 grid gap-3">
            <Row icon={<Phone />}>
              <a href={`tel:${contact.phone}`} dir="ltr" className={link}>
                {contact.phone}
              </a>
            </Row>
            <Row icon={<SocialLogo id="whatsapp" mono />}>
              <a href={contact.whatsapp} target="_blank" rel="noreferrer" className={link}>
                راسلنا على واتساب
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

      <div className="border-t border-white/10">
        <div className="wrap flex flex-wrap items-center justify-between gap-3 py-5 text-[13px] text-white/55">
          <p>
            © <span dir="ltr">{year}</span> جمعية {site.name}. جميع الحقوق محفوظة.
          </p>
          <a href="#top" className="inline-flex items-center gap-1.5 transition-colors hover:text-white">
            العودة للأعلى
            <ArrowUp aria-hidden="true" weight="bold" className="size-3.5" />
          </a>
        </div>
      </div>
    </footer>
  )
}

function Row({ icon, children }: { icon: ReactNode; children: ReactNode }) {
  return (
    <li className="flex items-start gap-3 text-white/70">
      <span aria-hidden="true" className="mt-0.5 grid size-5 shrink-0 place-items-center text-soil [&>svg]:size-[18px]">
        {icon}
      </span>
      <span className="min-w-0 break-words">{children}</span>
    </li>
  )
}
