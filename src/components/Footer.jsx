import { footerLinks } from '../data/site'
import TatreezBand from './TatreezBand'
import styles from './Footer.module.css'

const year = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className={`sheet ${styles.footer}`}>
      <div className={`container ${styles.top}`}>
        <div className={styles.brand}>
          <img src="/brand/logo.png" alt="تشاركي" width="137" height="36" />
          <p>منصة رقمية للعمل الإنساني، تحوّل العطاء إلى مشاريع موثّقة يصل أثرها لمستحقيه.</p>
        </div>

        {footerLinks.map((group) => (
          <nav key={group.title} className={styles.group} aria-label={group.title}>
            <h3>{group.title}</h3>
            {group.links.map((link) => (
              <a key={link.label} href={link.href}>
                {link.label}
              </a>
            ))}
          </nav>
        ))}
      </div>

      <div className={`container ${styles.bottom}`}>
        <p>كيانات قانونية غير ربحية في الولايات المتحدة والمملكة المتحدة.</p>
        <p>© {year} تشاركي. جميع الحقوق محفوظة.</p>
      </div>

      {/* the page ends with the same tatreez it starts with */}
      <TatreezBand />
    </footer>
  )
}
