// Keep numbers LTR inside Arabic text
const ltr = (text: string) => `⁦${text}⁩`

// $1,250
export const money = (n: number) => ltr(`$${n.toLocaleString('en-US')}`)

// 32%
export const percent = (n: number) => ltr(`${n}%`)

// 1,250
export const number = (n: number) => n.toLocaleString('en-US')

// Plus on the end side: 1,250+ in English, +1,250 (read right to left) in Arabic
export const plus = (n: number, dir: 'rtl' | 'ltr') => (dir === 'ltr' ? `${number(n)}+` : ltr(`+${number(n)}`))
