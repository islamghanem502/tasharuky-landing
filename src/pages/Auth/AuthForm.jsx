import { useState } from 'react'
import { useNavigate } from 'react-router'
import { login, register } from '../../lib/auth'
import Field from './Field'
import styles from './Auth.module.css'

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
    <div className={styles.formWrap}>
      <h1 className={styles.heading}>{heading}</h1>
      <p className={styles.text}>{text}</p>

      <form className={styles.form} onSubmit={onSubmit} onInput={onInput} noValidate>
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
          <div className={styles.row}>
            <label className={styles.check}>
              <input type="checkbox" name="remember" defaultChecked />
              تذكرني
            </label>
            {/* TODO: link to the reset password page */}
            <a href="#" className={styles.link}>
              نسيت كلمة المرور؟
            </a>
          </div>
        )}

        {errors.form && (
          <p className={styles.formError} role="alert">
            {errors.form}
          </p>
        )}

        <button type="submit" className={styles.submit} disabled={busy}>
          {busy ? <span className={styles.spinner} aria-label="جارٍ الإرسال" /> : submit}
        </button>

        {mode === 'register' && <p className={styles.terms}>بإنشاء الحساب فإنك توافق على شروط الاستخدام وسياسة الخصوصية.</p>}
      </form>
    </div>
  )
}
