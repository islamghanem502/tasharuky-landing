// Keeps "$12,345" in left-to-right order inside Arabic text
// (without it the $ jumps to the other side).
const ltr = (text) => `⁦${text}⁩`

// $12,345
export const money = (n) => ltr(`$${n.toLocaleString('en-US')}`)

// 12,345
export const number = (n) => n.toLocaleString('en-US')

// 0 to 100, one decimal
export const percent = (raised, goal) => Math.min(100, Math.round((raised / goal) * 1000) / 10)
