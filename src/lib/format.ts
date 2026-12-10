// Keep "$1,250" left-to-right inside Arabic text.
const ltr = (text: string) => `⁦${text}⁩`

// $1,250
export const money = (n: number) => ltr(`$${n.toLocaleString('en-US')}`)

// 1,250
export const number = (n: number) => n.toLocaleString('en-US')
