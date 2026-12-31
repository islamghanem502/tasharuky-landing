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
  photo: { src: string; alt: string } // 3:2, at least 840 px wide
  raised: number
  target: number
  give: Action
}

export type CampaignsContent = { title: string; text: string; currency: string; list: Campaign[] }

export type AboutContent = {
  title: string
  text: string
  photo: Photo // 4:3
  seal: { code: string; label: string }
  figures: { value: number; label: string }[]
}

export type StepsContent = { title: string; text: string; steps: { title: string; text: string }[] } // three steps

export type LastCallContent = {
  title: string // two lines
  text: string
  give: Action
  eid: string // first day of Eid, YYYY-MM-DD
  photo: Photo
}

export type HomeContent = { hero: HeroContent; campaigns: CampaignsContent; about: AboutContent; how: StepsContent; lastCall: LastCallContent }
