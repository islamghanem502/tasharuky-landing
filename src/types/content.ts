// Content types: what the pages get as props

// href: a home section ('#about'), or a page without the language base ('/campaigns')
export type NavLink = { label: string; href: string }

// A link, or a drop-down group
export type NavItem = {
  label: string
  href?: string
  children?: NavLink[]
  expand?: boolean // the footer lists all links of the group
  flat?: boolean // the phone menu shows its links without the group
}

export type SiteContent = {
  name: string
  slogan: { lead: string; rest: string }
  nav: NavItem[]
  give: NavLink & { short: string } // main button of the header; `short` is its label on phones
  tagline: string
  policies: NavLink[]
  contact: { whatsapp: NavLink; phone: NavLink; email: NavLink; address: string; hours: string; registration: string }
  socials: Social[]
}

export type Social = NavLink & { id: 'facebook' | 'instagram' | 'x' | 'youtube' }

export type Photo = { src: string; alt: string }

// Square, at least 1000 px
export type HeroPhoto = Photo & { id: 'dignity' | 'mercy' | 'growth' }

export type Hero = {
  text: string
  primary: NavLink
  secondary: NavLink
  photos: HeroPhoto[] // shown one after the other
}

// Heading of a section or page. accent: the last words of the title, in crimson.
export type Heading = { lead: string; title: string; accent: string; text: string }

export type AboutContent = Heading & { points: { id: string; title: string; text: string }[]; photo: Photo; cta: NavLink }

// Fields of work, also the campaign filter
export type FieldId = 'food' | 'relief' | 'family' | 'seasonal'
export type Field = { id: FieldId; title: string; text: string }
export type FieldsContent = Heading & { list: Field[] }

export type LastCallContent = { title: [string, string]; text: string; cta: NavLink } // title: two lines

// Photos are 3:2
export type Campaign = {
  id: number // used in its URL
  title: string
  category: FieldId
  status: 'open' | 'ended' | 'completed' // completed: a success story
  photo: Photo
  raised: number // USD
  target: number // USD
  donors: number
  ends?: string // last day, yyyy-mm-dd
  impact?: string // completed only: what the money covered
}

// Rest of the campaign's page
export type CampaignDetails = {
  summary: string // under the title, also the meta description
  story: string[] // paragraphs
  gifts?: { amount: number; text: string }[] // what each amount does
  video?: string // YouTube id
}

export type Commitment = { id: string; title: string; text: string }
export type PromiseContent = Heading & { list: Commitment[]; photos: [Photo, Photo] } // photos: square, then 4:5

export type HomeContent = {
  hero: Hero
  campaigns: Heading
  about: AboutContent
  fields: FieldsContent
  promise: PromiseContent
  call: LastCallContent
}

export type CampaignsPage = Heading

// Call to action at the end of a page
export type Cta = { title: string; text: string }

export type SectorsPage = Heading & { sectors: Field[]; cta: Cta }

export type StoriesPage = Heading & { cta: Cta }

export type Step = { title: string; text: string }
export type Faq = { q: string; a: string }

export type HowItWorksPage = Heading & {
  stepsTitle: string
  steps: Step[] // for the supporter
  promiseTitle: string
  promises: Step[] // our commitments
  faqTitle: string
  faqs: Faq[]
}

// Policy page: numbered sections
export type Policy = {
  slug: string // /policies/<slug>
  title: string
  summary: string // meta description
  updated: string // yyyy-mm-dd
  sections: { heading: string; paragraphs: string[] }[]
}

// topics: text that ?topic=<key> puts in the message
export type ContactPage = Heading & { topics: Record<Topic, string> }
export type Topic = 'volunteer' | 'partner'

// News, newest first
export type NewsPost = {
  id: number // used in its URL
  title: string
  date: string // yyyy-mm-dd
  excerpt: string // on the card, also the meta description
  image: Photo
  body: string[] // paragraphs
}
export type NewsPage = Heading

// id: YouTube id
export type Video = { id: string; title: string; poster: string }
export type VideosPage = Heading & { videos: Video[]; cta: Cta }

// Way to take part. topic: opens the contact form; without it, the campaigns page.
export type JoinWay = { id: 'volunteer' | 'share' | 'partner'; title: string; text: string; action: string; topic?: Topic }

export type JoinPage = Heading & {
  ways: JoinWay[]
  stepsTitle: string
  steps: Step[] // after the message is sent
}
