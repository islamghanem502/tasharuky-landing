import { useEffect } from 'react'
import { Link } from 'react-router'
import TatreezBand from '../../components/TatreezBand'
import AuthForm from './AuthForm'
import styles from './Auth.module.css'

const year = new Date().getFullYear()

const titles = {
  login: 'تسجيل الدخول',
  register: 'إنشاء حساب',
}

// Login and sign up share this page: the form in a card, with soft rings around it.
export default function Auth({ mode }) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [])

  return (
    <div className={styles.page}>
      <title>{`${titles[mode]} — تشاركي`}</title>
      <TatreezBand />

      <div className={styles.side}>
        <header className={styles.top}>
          <Link to="/" aria-label="تشاركي">
            <img src="/brand/logo.png" alt="تشاركي" width="137" height="36" />
          </Link>
          <Link to="/" className={styles.back}>
            العودة للرئيسية
          </Link>
        </header>

        <main className={styles.card}>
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
    </div>
  )
}
