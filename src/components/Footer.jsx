import { Link } from 'react-router'
import { footerLinks } from '../data/site'
import TatreezBand from './TatreezBand'

const year = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="sheet bg-ink text-[15px] text-white/72">
      <div className="wrap grid grid-cols-2 gap-x-6 gap-y-7 pt-10 pb-7 min-[561px]:grid-cols-3 min-[561px]:gap-8 desk:grid-cols-[1.6fr_repeat(3,1fr)] desk:pt-14 desk:pb-10">
        <div className="col-span-full desk:col-span-1">
          {/* white logo on the dark footer */}
          <img src="/brand/logo.png" alt="تشاركي" width="137" height="36" className="h-[34px] w-auto brightness-0 invert" />
          <p className="mt-3.5 max-w-[26em] leading-[1.8]">منصة رقمية للعمل الإنساني، تحوّل العطاء إلى مشاريع موثّقة يصل أثرها لمستحقيه.</p>
        </div>

        {footerLinks.map((group) => (
          <nav key={group.title} className="grid content-start gap-2.5" aria-label={group.title}>
            <h3 className="mb-1 text-base font-bold text-white">{group.title}</h3>
            {group.links.map((link) =>
              link.href.startsWith('/') ? (
                <Link key={link.label} to={link.href} className="transition-colors hover:text-white">
                  {link.label}
                </Link>
              ) : (
                <a key={link.label} href={link.href} className="transition-colors hover:text-white">
                  {link.label}
                </a>
              ),
            )}
          </nav>
        ))}
      </div>

      <div className="wrap flex flex-col flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-white/12 py-5 text-center text-[13px] min-[561px]:flex-row min-[561px]:text-start">
        <p>كيانات قانونية غير ربحية في الولايات المتحدة والمملكة المتحدة.</p>
        <p>© {year} تشاركي. جميع الحقوق محفوظة.</p>
      </div>

      {/* the page ends with the same tatreez it starts with */}
      <TatreezBand />
    </footer>
  )
}
