import { useEffect, useRef, useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router'
import { useLocale } from '@/i18n/locale'
import { isEmail, parseAmount, thanksPath } from '@/lib/giving'
import type { SendGift } from '@/services/gifts'
import type { Extra } from '@/types/content'

type Line = Extra & { count: number }

// What the giver chose, and sending it. `items`: all that can be chosen.
export function useGiving(items: Extra[], onGive: SendGift) {
  const { locale, t } = useLocale()
  const navigate = useNavigate()
  const [counts, setCounts] = useState<Record<string, number>>({})
  const [other, setOther] = useState('')
  const [email, setEmail] = useState('')
  const [wrong, setWrong] = useState<'other' | 'empty' | 'email' | null>(null)
  const [sending, setSending] = useState(false)
  const [failure, setFailure] = useState<string | null>(null) // why the payment did not start
  const otherRef = useRef<HTMLInputElement>(null)
  const emailRef = useRef<HTMLInputElement>(null)

  const lines: Line[] = items.filter(({ id }) => counts[id]).map((item) => ({ ...item, count: counts[item.id] }))
  const otherAmount = parseAmount(other) ?? 0
  const total = lines.reduce((sum, { price, count }) => sum + price * count, otherAmount)

  // back from the payment page: the browser may show this page as it was left, still sending
  useEffect(() => {
    const onShow = (e: PageTransitionEvent) => e.persisted && setSending(false)
    window.addEventListener('pageshow', onShow)
    return () => window.removeEventListener('pageshow', onShow)
  }, [])

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    if (sending) return
    const problem = other.trim() && !otherAmount ? 'other' : !total ? 'empty' : !isEmail(email.trim()) ? 'email' : null
    setWrong(problem)
    setFailure(null)
    if (problem === 'other') otherRef.current?.focus()
    if (problem === 'email') emailRef.current?.focus()
    if (problem) return

    setSending(true)
    try {
      const result = await onGive({
        items: lines.map(({ id, count }) => ({ id, count })),
        other: otherAmount || undefined,
        amount: total,
        currency: 'USD',
        email: email.trim(),
        locale,
      })
      if (result.status === 'redirect') return location.assign(result.url)
      if (result.status === 'paid') return await navigate(thanksPath(total, result.reference))
      setFailure(result.message ?? t.failed)
    } catch {
      setFailure(t.noAnswer)
    }
    setSending(false)
  }

  // a change clears the message
  const setCount = (id: string, count: number) => {
    setCounts((c) => ({ ...c, [id]: count }))
    setWrong(null)
  }
  const changeOther = (value: string) => {
    setOther(value)
    setWrong(null)
  }
  const changeEmail = (value: string) => {
    setEmail(value)
    setWrong(null)
  }

  return {
    counts,
    other,
    otherAmount,
    email,
    lines,
    total,
    wrong,
    sending,
    failure,
    otherRef,
    emailRef,
    submit,
    setCount,
    setOther: changeOther,
    setEmail: changeEmail,
  }
}

export type Giving = ReturnType<typeof useGiving>
