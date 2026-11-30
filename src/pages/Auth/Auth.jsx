import { useEffect } from 'react'
import { Link } from 'react-router'
import TatreezBand from '../../components/TatreezBand'
import AuthForm from './AuthForm'

const year = new Date().getFullYear()

const titles = {
  login: 'تسجيل الدخول',
  register: 'إنشاء حساب',
}

const tab = 'relative py-[9px] text-center text-[15px] font-bold text-muted transition-colors duration-200 aria-[current=page]:text-ink'

// Login and sign up share this page: the form in a card, with soft rings around it.
export default function Auth({ mode }) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [])

  return (
    <div className="flex min-h-dvh flex-col overflow-hidden bg-page">
      <title>{`${titles[mode]} — تشاركي`}</title>
      <TatreezBand />

      {/* Behind the card: thin teal rings every 90px fading out from the middle, over a soft glow.
          Centred on the card, and a fixed size, so it is the same on every screen. */}
      <div className="wrap relative isolate flex flex-1 flex-col pt-5 pb-6 before:pointer-events-none before:absolute before:top-[46%] before:left-1/2 before:-z-1 before:size-[1400px] before:-translate-1/2 before:bg-[repeating-radial-gradient(circle,transparent_0_89px,rgb(47_149_151/0.16)_89px_90px),radial-gradient(circle,rgb(47_149_151/0.14),transparent_40%)] before:[mask-image:radial-gradient(circle,#000_20%,transparent_62%)] before:content-['']">
        <header className="flex items-center justify-between">
          <Link to="/" aria-label="تشاركي">
            <img src="/brand/logo.png" alt="تشاركي" width="137" height="36" className="h-8 w-auto md:h-9" />
          </Link>
          <Link to="/" className="text-[15px] font-semibold text-muted transition-colors duration-150 hover:text-ink">
            العودة للرئيسية
          </Link>
        </header>

        {/* top-aligned, so nothing jumps when errors show or the tab changes */}
        <main className="mx-auto mt-7 mb-10 w-[min(460px,100%)] rounded-[20px] border border-line/80 bg-surface px-[18px] pt-[22px] pb-6 shadow-lift md:mt-[clamp(32px,8vh,88px)] md:rounded-3xl md:px-8 md:pt-7 md:pb-8">
          {/* the two tabs; the white pill slides to the open one */}
          <nav
            className={`relative mb-9 grid grid-cols-2 rounded-xl bg-page p-1 before:absolute before:inset-y-1 before:right-1 before:w-[calc(50%-4px)] before:rounded-[9px] before:bg-surface before:shadow-[0_1px_3px_rgb(33_41_59/0.12)] before:transition-transform before:duration-300 before:ease-soft before:content-[''] ${
              mode === 'register' ? 'before:-translate-x-full' : ''
            }`}
            aria-label="الحساب"
          >
            <Link to="/login" replace className={tab} aria-current={mode === 'login' ? 'page' : undefined}>
              {titles.login}
            </Link>
            <Link to="/register" replace className={tab} aria-current={mode === 'register' ? 'page' : undefined}>
              {titles.register}
            </Link>
          </nav>

          {/* a new form for each mode, so errors and fields start fresh */}
          <AuthForm key={mode} mode={mode} />
        </main>

        <footer className="mt-auto text-center text-[13px] text-muted">© {year} تشاركي</footer>
      </div>
    </div>
  )
}
