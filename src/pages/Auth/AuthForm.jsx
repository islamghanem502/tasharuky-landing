import { useRef, useState } from 'react'
import { useNavigate } from 'react-router'
import { login, register } from '../../lib/auth'
import { gsap, reduced, useGSAP } from '../../lib/gsap'
import Field from './Field'

const modes = {
  login: {
    heading: 'أهلًا بعودتك',
    text: 'سجّل دخولك لتتابع تبرعاتك وأثرها.',
    submit: 'تسجيل الدخول',
    send: login,
  },
  register: {
    heading: 'أنشئ حسابك',
    text: 'حساب واحد لتتبرع أسرع وتتابع أثر كل مساهمة.',
    submit: 'إنشاء الحساب',
    send: register,
  },
}

// One message per field that needs fixing.
function check(mode, data) {
  const errors = {}
  if (mode === 'register' && data.name.trim().length < 2) errors.name = 'اكتب اسمك'
  if (!/^\S+@\S+\.\S+$/.test(data.email)) errors.email = 'اكتب بريدًا إلكترونيًا صحيحًا'
  if (mode === 'login' && !data.password) errors.password = 'اكتب كلمة المرور'
  if (mode === 'register' && data.password.length < 8) errors.password = 'كلمة المرور 8 أحرف على الأقل'
  return errors
}

export default function AuthForm({ mode }) {
  const { heading, text, submit, send } = modes[mode]
  const [errors, setErrors] = useState({})
  const [busy, setBusy] = useState(false)
  const navigate = useNavigate()
  const root = useRef(null)

  // fades in each time the tab changes (a new form is mounted for each mode)
  useGSAP(() => {
    if (!reduced()) gsap.from(root.current, { y: 8, opacity: 0, duration: 0.4 })
  })

  const onSubmit = async (e) => {
    e.preventDefault()
    const form = e.currentTarget
    const data = Object.fromEntries(new FormData(form))
    const found = check(mode, data)
    setErrors(found)

    // take the user to the first field to fix
    const first = Object.keys(found)[0]
    if (first) return form.elements[first].focus()

    setBusy(true)
    try {
      await send(data)
      navigate('/')
    } catch {
      setErrors({ form: 'تعذّر الإتمام الآن، حاول مرة أخرى.' })
      setBusy(false)
    }
  }

  // the error of a field goes away as soon as the user edits it
  const onInput = (e) => {
    const name = e.target.name
    if (errors[name]) setErrors({ ...errors, [name]: undefined })
  }

  return (
    <div ref={root}>
      <h1 className="text-[26px] leading-[1.3] font-extrabold md:text-3xl">{heading}</h1>
      <p className="mt-1.5 text-muted">{text}</p>

      <form className="mt-7 grid gap-[18px]" onSubmit={onSubmit} onInput={onInput} noValidate>
        {mode === 'register' && <Field label="الاسم الكامل" name="name" autoComplete="name" error={errors.name} />}

        <Field
          label="البريد الإلكتروني"
          name="email"
          type="email"
          dir="ltr"
          autoComplete="email"
          placeholder="name@example.com"
          error={errors.email}
        />

        <Field
          label="كلمة المرور"
          name="password"
          type="password"
          autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
          hint={mode === 'register' ? '8 أحرف على الأقل' : undefined}
          error={errors.password}
        />

        {mode === 'login' && (
          <div className="flex items-center justify-between text-sm">
            <label className="flex cursor-pointer items-center gap-2">
              <input type="checkbox" name="remember" defaultChecked className="m-0 size-[18px] accent-teal-dark" />
              تذكرني
            </label>
            {/* TODO: link to the reset password page */}
            <a href="#" className="font-bold text-teal-dark hover:underline">
              نسيت كلمة المرور؟
            </a>
          </div>
        )}

        {errors.form && (
          <p className="rounded-[10px] bg-[#fef3f2] px-3.5 py-2.5 text-sm text-error" role="alert">
            {errors.form}
          </p>
        )}

        <button
          type="submit"
          className="mt-1 grid h-[50px] place-items-center rounded-xl border-0 bg-brick text-base font-extrabold text-white transition-colors duration-150 hover:bg-brick-dark disabled:cursor-wait"
          disabled={busy}
        >
          {busy ? <span className="size-5 animate-spin-fast rounded-full border-2 border-white/35 border-t-white" aria-label="جارٍ الإرسال" /> : submit}
        </button>

        {mode === 'register' && <p className="text-center text-[13px] text-muted">بإنشاء الحساب فإنك توافق على شروط الاستخدام وسياسة الخصوصية.</p>}
      </form>
    </div>
  )
}
