export type Photo = {
  src: string
  small: string // about 1000px wide, for phones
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

export type HomeContent = { hero: HeroContent }
