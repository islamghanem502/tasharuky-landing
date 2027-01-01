export type Photo = {
  src: string
  width: number
  height: number
  alt: string
  small?: boolean // it also has an 800 px copy for small screens: photo.webp, photo-800.webp
}

// Without `href` it shows as a button that does nothing yet
export type Action = { label: string; href?: string }

// An action, or a drop-down group
export type NavItem = Action & { children?: Action[] }

export type SiteContent = {
  name: string
  nav: NavItem[]
  give: Action // main button of the header
  footer: { text: string; groups: { title: string; links: Action[] }[]; legal: string }
  contact: { email: string; address: string; social: { name: 'facebook' | 'instagram' | 'youtube'; href: string }[] }
}

// Figures of the campaign, the same in both languages
export type Campaign = {
  eid: string // first day of Eid, YYYY-MM-DD
  currency: string // sign before an amount
  raised: number // by gifts, extras and typed amounts together
  target: number
}

export type HeroContent = {
  lead: string // large first word
  rest: [string, string, string] // the rest of the title, its middle part on a red label
  text: string
  primary: Action
  secondary: Action
  photo: Photo
}

export type GiftIcon = 'clothes' | 'eidiya' | 'basket' | 'cakes' | 'toy' | 'sweets' | 'shoes' | 'balloons' // GiftDrawing.tsx

// A small gift to add to the others
export type Extra = { id: string; title: string; icon: GiftIcon; price: number }

export type Gift = Extra & {
  text: string
  photo: Photo // 3:2, at least 840 px wide
  raised: number
  target: number
}

export type GiftsContent = {
  title: string
  text: string
  list: Gift[] // four
  other: { title: string; text: string } // any amount
  extras: { title: string; text: string; list: Extra[] } // four
}

export type AboutContent = {
  title: string
  text: string
  photo: Photo // 4:3
  seal: { code: string; label: string }
  figures: { value: number; label: string }[]
  more?: Action
}

export type StepsContent = { title: string; steps: { title: string; text: string }[] } // three steps

type Question = { question: string; answer: string; more?: Action }
export type QuestionsContent = { title: string; list: Question[]; contact: { text: string; more: Action } }

export type LastCallContent = {
  title: string // two lines
  text: string
  give: Action
  photo: Photo
}

// title, text: of the browser tab, search engines and shared links
export type Meta = { title: string; text: string }

export type HomeContent = {
  meta: Meta
  hero: HeroContent
  gifts: GiftsContent
  about: AboutContent
  how: StepsContent
  questions: QuestionsContent
  lastCall: LastCallContent
}

// Other pages
export type AboutPageContent = { title: string; promises: { title: string; list: { title: string; text: string }[] } }
export type ContactPageContent = { title: string; text: string; email: string; write: string; address: string; follow: string }
export type ThanksPageContent = { title: string; text: string; share: string; shareText: string; more: Action }
export type NotFoundContent = { title: string; text: string; primary: Action; secondary: Action }
export type PagesContent = { about: AboutPageContent; contact: ContactPageContent; thanks: ThanksPageContent; notFound: NotFoundContent }

// A paragraph, a small title or a list
export type PolicyPart = string | { title: string } | { list: string[] }
export type Policy = { slug: string; title: string; updated: string; sections: { heading: string; parts: PolicyPart[] }[] }
