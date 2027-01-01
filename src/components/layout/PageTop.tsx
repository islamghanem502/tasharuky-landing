import type { ReactNode } from 'react'

type Props = {
  title: string
  text?: string
  children?: ReactNode
}

// Title of an inner page, under the header
export default function PageTop({ title, text, children }: Props) {
  return (
    <div className="wrap pt-[calc(var(--nav-h)+1.5rem)] md:pt-[calc(var(--nav-h)+2.5rem)]">
      <h1 className="text-[clamp(1.875rem,3.8vw,3rem)] leading-[1.4] font-bold text-balance text-green en:leading-[1.15]">{title}</h1>
      {text && <p className="mt-1.5 max-w-[38rem] text-[17px]/[1.85] text-pretty text-ink/80 en:mt-3 en:leading-[1.7]">{text}</p>}
      {children}
    </div>
  )
}
