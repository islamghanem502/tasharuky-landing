export type Photo = {
  src: string
  width: number
  height: number
  alt: string
  widths?: number[] // of its AVIF and WebP copies, made by `npm run images`. Without them only `src` is used.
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

export type HeroContent = {
  lead: string // large first word, in green
  rest: string // the rest of the title
  text: string
  primary: Action
  secondary: Action
  photo: Photo
}

export type Campaign = {
  id: string
  title: string
  text: string
  photo: Photo // 3:2, at least 840 px wide
  raised: number
  target: number
  give: string // label of its button
  story: string[] // paragraphs of its page
  gifts: { amount: number; text: string }[] // three ready amounts, and what each one brings
}

export type CampaignsContent = { title: string; text: string; currency: string; list: Campaign[] }

export type AboutContent = {
  title: string
  text: string
  photo: Photo // 4:3
  seal: { code: string; label: string }
  figures: { value: number; label: string }[]
  more?: Action
}

export type StepsContent = { title: string; text: string; steps: { title: string; text: string }[] } // three steps

export type Question = { question: string; answer: string; more?: Action }
export type QuestionsContent = { title: string; text: string; list: Question[] }

export type LastCallContent = {
  title: string // two lines
  text: string
  give: Action
  eid: string // first day of Eid, YYYY-MM-DD
  photo: Photo
}

// title, text: of the browser tab, search engines and shared links
export type Meta = { title: string; text: string }

export type HomeContent = {
  meta: Meta
  hero: HeroContent
  campaigns: CampaignsContent
  about: AboutContent
  how: StepsContent
  questions: QuestionsContent
  lastCall: LastCallContent
}

// Other pages
export type AboutPageContent = { title: string; text: string; promises: { title: string; list: { title: string; text: string }[] } }
export type ContactPageContent = { title: string; text: string; email: string; write: string; address: string; follow: string }
export type ThanksPageContent = { title: string; text: string; share: string; shareText: string; more: Action }
export type NotFoundContent = { title: string; text: string; more: Action }
export type PagesContent = { about: AboutPageContent; contact: ContactPageContent; thanks: ThanksPageContent; notFound: NotFoundContent }

// A paragraph, a small title or a list
export type PolicyPart = string | { title: string } | { list: string[] }
export type Policy = { slug: string; title: string; updated: string; sections: { heading: string; parts: PolicyPart[] }[] }
