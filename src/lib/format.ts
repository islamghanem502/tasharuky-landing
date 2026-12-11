// Keep numbers LTR inside Arabic text
const ltr = (text: string) => `⁦${text}⁩`

// $1,250
export const money = (n: number) => ltr(`$${n.toLocaleString('en-US')}`)

// 32%
export const percent = (n: number) => ltr(`${n}%`)

// 1,250
export const number = (n: number) => n.toLocaleString('en-US')

// Plus at the end side: 1,250+ (en), +1,250 (ar)
export const plus = (n: number, dir: 'rtl' | 'ltr') => (dir === 'ltr' ? `${number(n)}+` : ltr(`+${number(n)}`))
