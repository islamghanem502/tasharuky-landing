import { useRef, useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router'
import { useLocale } from '@/i18n/locale'
import { isEmail, parseAmount } from '@/lib/giving'
import type { SendGift } from '@/services/gifts'
import type { Extra } from '@/types/content'

export type Line = Extra & { count: number }

// What the giver chose, and sending it. `items`: all that can be chosen. `onGive` starts the payment.
export function useGiving(items: Extra[], onGive: SendGift) {
  const { locale } = useLocale()
  const navigate = useNavigate()
  const [counts, setCounts] = useState<Record<string, number>>({})
  const [other, setOther] = useState('')
  const [email, setEmail] = useState('')
  const [wrong, setWrong] = useState<'other' | 'empty' | 'email' | null>(null)
  const [state, setState] = useState<'idle' | 'sending' | 'failed'>('idle')
  const otherRef = useRef<HTMLInputElement>(null)
  const emailRef = useRef<HTMLInputElement>(null)

  const lines: Line[] = items.filter(({ id }) => counts[id]).map((item) => ({ ...item, count: counts[item.id] }))
  const otherAmount = parseAmount(other) ?? 0
  const total = lines.reduce((sum, { price, count }) => sum + price * count, otherAmount)

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    if (state === 'sending') return
    const problem = other.trim() && !otherAmount ? 'other' : !total ? 'empty' : !isEmail(email.trim()) ? 'email' : null
    setWrong(problem)
    if (problem === 'other') otherRef.current?.focus()
    if (problem === 'email') emailRef.current?.focus()
    if (problem) return

    setState('sending')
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
      if (result.status === 'paid') return await navigate(`/thanks?amount=${total}`)
      setState('failed')
    } catch {
      setState('failed')
    }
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
    state,
    otherRef,
    emailRef,
    submit,
    setCount,
    setOther: changeOther,
    setEmail: changeEmail,
  }
}

export type Giving = ReturnType<typeof useGiving>
