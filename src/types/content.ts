export type Photo = {
  src: string
  small: string // about 720px wide, for phones
  width: number
  height: number
  alt: string
}

// Without `href` it shows as a button that does nothing yet
export type Action = { label: string; href?: string }

// An action, or a drop-down group
export type NavItem = Action & { children?: Action[] }

export type SiteContent = {
  name: string
  nav: NavItem[]
  give: Action // main button of the header
}

export type HeroContent = {
  lead: string // large first word, in gold
  rest: string // the rest of the title
  text: string
  primary: Action
  secondary: Action
  photo: Photo
}

// One envelope: an amount and what it brings
export type Gift = { amount: number; label: string }

export type EidiyaContent = {
  title: string
  text: string
  currency: string
  gifts: Gift[] // three envelopes
  custom: { label: string; placeholder: string; field: string } // the fourth, the giver writes the amount
  cta: string
}

export type Campaign = {
  id: string
  title: string
  text: string
  photo: { src: string; alt: string } // 8:9, at least 640 px wide
  raised: number
  target: number
  give: Action
}

export type CampaignsContent = { title: string; text: string; currency: string; list: Campaign[] }

export type HomeContent = { hero: HeroContent; campaigns: CampaignsContent; eidiya: EidiyaContent }
