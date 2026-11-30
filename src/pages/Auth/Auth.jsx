import { useEffect } from 'react'
import { Link } from 'react-router'
import { stats } from '../../data/site'
import { number } from '../../lib/format'
import AuthForm from './AuthForm'
import styles from './Auth.module.css'

const PHOTO = '/campaigns/safety.webp'
const year = new Date().getFullYear()

const titles = {
  login: 'تسجيل الدخول',
  register: 'إنشاء حساب',
}

// Login and sign up share this page: the form on one side, a photo on the other.
export default function Auth({ mode }) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [])

  return (
    <div className={styles.page}>
      <title>{`${titles[mode]} — تشاركي`}</title>

      <div className={styles.side}>
        <header className={styles.top}>
          <Link to="/" aria-label="تشاركي">
            <img src="/brand/logo.png" alt="تشاركي" width="137" height="36" />
          </Link>
          <Link to="/" className={styles.back}>
            العودة للرئيسية
          </Link>
        </header>

        <main className={styles.body}>
          {/* the two tabs; the white pill slides to the open one */}
          <nav className={styles.tabs} data-mode={mode} aria-label="الحساب">
            <Link to="/login" replace aria-current={mode === 'login' ? 'page' : undefined}>
              {titles.login}
            </Link>
            <Link to="/register" replace aria-current={mode === 'register' ? 'page' : undefined}>
              {titles.register}
            </Link>
          </nav>

          {/* a new form for each mode, so errors and fields start fresh */}
          <AuthForm key={mode} mode={mode} />
        </main>

        <footer className={styles.foot}>© {year} تشاركي</footer>
      </div>

      <aside className={styles.panel} aria-hidden="true">
        <img src={PHOTO} alt="" />
        <div className={styles.quote}>
          <p>كل مساهمة منك تصنع أثرًا يمكن تتبعه بوضوح</p>
          <span>
            <b>{number(stats[0].value)}</b> {stats[0].label}
          </span>
        </div>
      </aside>
    </div>
  )
}
