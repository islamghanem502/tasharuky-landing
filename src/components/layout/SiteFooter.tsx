import type { ReactNode } from 'react'
import type { Icon } from '@phosphor-icons/react'
import {
  ArrowUp,
  Clock,
  EnvelopeSimple,
  FacebookLogo,
  Globe,
  IdentificationCard,
  InstagramLogo,
  MapPin,
  Phone,
  WhatsappLogo,
  XLogo,
  YoutubeLogo,
} from '@phosphor-icons/react'
import type { NavLink, SiteContent, Social } from '@/types/content'
import LargePrint from '@/components/brand/LargePrint'
import Logo from '@/components/brand/Logo'
import LanguageLink from '@/components/layout/LanguageLink'
import Link from '@/components/shared/Link'
import { usePaths } from '@/hooks/usePaths'
import { useLocale } from '@/i18n/locale'

// current: the nav link this page stands for, off the home page
type Props = { site: SiteContent; current?: string }

const link = 'text-ivory/75 transition-colors hover:text-ivory'
const pill = 'inline-flex h-12 items-center justify-center gap-2.5 rounded-full px-5 font-semibold whitespace-nowrap transition-colors duration-300 max-sm:grow'
const socialIcons: Record<Social['id'], Icon> = { facebook: FacebookLogo, instagram: InstagramLogo, x: XLogo, youtube: YoutubeLogo }
const year = new Date().getFullYear()

// Footer, the darkest ground of the site: the slogan and the two quick ways to talk, then the brand, links, policies and contact details.
// The print in the corner is the guide's closing page, a shade above the ground
export default function SiteFooter({ site, current }: Props) {
  const { contact } = site
  const { t } = useLocale()
  // a group lists its pages, or links to the first of them (`expand` in site.ts)
  const pages = site.nav.flatMap((item): NavLink[] =>
    item.expand && item.children ? item.children : [{ label: item.label, href: item.href ?? item.children![0].href }],
  )

  return (
    <footer id="contact" className="relative isolate overflow-hidden bg-coal text-[15px] text-ivory [--focus:var(--color-gold)]">
      <LargePrint className="absolute right-0 bottom-0 -z-10 w-[78%] max-w-[480px] -scale-x-100 fill-ivory/[.03] ltr:right-auto ltr:left-0 ltr:scale-x-100" />

      <div className="wrap">
        <div className="flex flex-wrap items-center justify-between gap-x-10 gap-y-6 border-b border-ivory/12 py-9 md:py-11">
          <p className="text-[clamp(1.4rem,2.9vw,2.25rem)] leading-[1.7] font-bold text-balance en:leading-tight">
            <span className="text-gold">{site.slogan.lead}</span> {site.slogan.rest}
          </p>
          <div className="flex flex-wrap gap-3 max-sm:w-full">
            <Link href={contact.whatsapp.href} className={`${pill} bg-ivory text-ink hover:bg-gold`}>
              <WhatsappLogo aria-hidden="true" weight="fill" className="size-6 text-[#1a9e4b]" />
              {contact.whatsapp.label}
            </Link>
            <Link
              href={contact.phone.href}
              aria-label={`${t.callUs}: ${contact.phone.label}`}
              className={`${pill} ring-[1.5px] ring-ivory/30 ring-inset hover:ring-ivory`}
            >
              <Phone aria-hidden="true" className="size-5 text-gold" />
              <span dir="ltr">{contact.phone.label}</span>
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-x-8 gap-y-9 py-10 lg:grid-cols-[1.5fr_.8fr_1.1fr_1.4fr] lg:gap-x-12 lg:py-12">
          <div className="max-lg:col-span-2">
            <Logo title={site.name} light className="h-14" />
            <p className="mt-4 max-w-[27em] leading-[1.8] text-pretty text-ivory/75 en:leading-[1.65]">{site.tagline}</p>
            <ul className="mt-5 flex flex-wrap gap-2.5" aria-label={t.followUs}>
              {site.socials.map((s) => {
                const SocialIcon = socialIcons[s.id]
                return (
                  <li key={s.id}>
                    <Link
                      href={s.href}
                      aria-label={s.label}
                      className="grid size-11 place-items-center rounded-[45%] bg-ivory/10 transition-colors hover:bg-gold hover:text-ink"
                    >
                      <SocialIcon aria-hidden="true" className="size-5" />
                    </Link>
                  </li>
                )
              })}
            </ul>
          </div>

          <Links title={t.links} list={[...pages, site.give]} current={current} />
          <Links title={t.policies} list={site.policies} current={current} />

          <div className="max-lg:col-span-2">
            <h2 className="font-bold">{t.contactUs}</h2>
            <ul className="mt-4 grid gap-3 sm:max-lg:grid-cols-2">
              <Detail icon={EnvelopeSimple}>
                <Link href={contact.email.href} className={link}>
                  <span dir="ltr">{contact.email.label}</span>
                </Link>
              </Detail>
              <Detail icon={MapPin}>{contact.address}</Detail>
              <Detail icon={Clock}>{contact.hours}</Detail>
              <Detail icon={IdentificationCard}>{contact.registration}</Detail>
            </ul>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-3 border-t border-ivory/12 py-5 text-sm">
          <p className="text-ivory/70">
            © <span dir="ltr">{year}</span> {t.rights(site.name)}
          </p>
          <div className="flex items-center gap-6">
            <LanguageLink icon={<Globe aria-hidden="true" className="size-4" />} className={`inline-flex items-center gap-1.5 ${link}`} />
            <a href="#top" className={`inline-flex items-center gap-1.5 ${link}`}>
              {t.backToTop}
              <ArrowUp aria-hidden="true" className="size-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}

function Links({ title, list, current }: { title: string; list: NavLink[]; current?: string }) {
  const paths = usePaths()
  return (
    <nav aria-label={title}>
      <h2 className="font-bold">{title}</h2>
      <ul className="mt-3 grid gap-1">
        {list.map((l) => (
          <li key={l.label}>
            <Link href={paths.link(l.href, current)} className={`inline-block py-1 ${link}`}>
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}

function Detail({ icon: DetailIcon, children }: { icon: Icon; children: ReactNode }) {
  return (
    <li className="flex items-start gap-3 text-ivory/75">
      <DetailIcon aria-hidden="true" className="mt-1 size-[18px] shrink-0 text-gold" />
      <span className="min-w-0 break-words">{children}</span>
    </li>
  )
}
