// Content types. Pages get these as props.

// href: '#section' on the home page, or a page path without the language base ('/campaigns')
export type NavLink = { label: string; href: string }

// A top-level nav entry: a link, or a drop-down group of links
// `expand`: the footer lists the group's links one by one instead of the group's name
// `lead`: the phone menu lists the group's links first, so the main pages are one tap away
export type NavItem = { label: string; href?: string; children?: NavLink[]; expand?: boolean; lead?: boolean }

export type SiteContent = {
  name: string
  slogan: { lead: string; rest: string }
  nav: NavItem[]
  give: NavLink & { short: string } // the header's button; `short` is its label on phones
  tagline: string
  policies: NavLink[]
  contact: { whatsapp: NavLink; phone: NavLink; email: NavLink; address: string; hours: string; registration: string }
  socials: Social[]
}

export type Social = NavLink & { id: 'facebook' | 'instagram' | 'x' | 'youtube' }

export type Photo = { src: string; alt: string }

// Square, 1000 px or more
export type HeroPhoto = Photo & { id: 'dignity' | 'mercy' | 'growth' }

export type Hero = {
  text: string
  primary: NavLink
  secondary: NavLink
  photos: HeroPhoto[] // one after the other, by themselves
}

// Section heading: the last words carry the accent colour
export type Heading = { lead: string; title: string; accent: string; text: string }

export type AboutContent = Heading & { points: { id: string; title: string; text: string }[]; photo: Photo; cta: NavLink }

// The fields of work: the home section, the fields page and the campaign filter use the same four
export type FieldId = 'food' | 'relief' | 'family' | 'seasonal'
export type Field = { id: FieldId; title: string; text: string }
export type FieldsContent = Heading & { list: Field[]; cta: NavLink }

export type LastCallContent = { title: [string, string]; text: string; cta: NavLink } // two lines of title

// Photos are 3:2
export type Campaign = {
  id: number // links to its page are built from it
  title: string
  category: FieldId
  status: 'open' | 'ended' | 'completed' // completed ones are the success stories
  photo: Photo
  raised: number // USD
  target: number // USD
  donors: number
  ends?: string // last day, yyyy-mm-dd
  impact?: string // completed only: what the sum covered
}

// What a campaign's own page shows
export type CampaignDetails = {
  summary: string // one line under the title, also the meta description
  story: string[] // paragraphs
  gifts?: { amount: number; text: string }[] // what a given amount does
  video?: string // YouTube id
}

export type Commitment = { id: string; title: string; text: string }
export type PromiseContent = Heading & { list: Commitment[]; photos: [Photo, Photo] } // front (square), behind it (4:5)

export type HomeContent = {
  hero: Hero
  campaigns: Heading // the list itself is shared with the campaigns page
  about: AboutContent
  fields: FieldsContent
  promise: PromiseContent
  call: LastCallContent
}

// Intro of an inner page; its text is also the page's meta description
export type CampaignsPage = Heading

// A call at the foot of a page
export type Cta = { title: string; text: string }

export type SectorsPage = Heading & { sectors: Field[]; cta: Cta }

// Success stories: the completed campaigns, with a call to join the next one
export type StoriesPage = Heading & { cta: Cta }

export type Step = { title: string; text: string }
export type Faq = { q: string; a: string }

export type HowItWorksPage = Heading & {
  stepsTitle: string
  steps: Step[] // for a supporter, in order
  promiseTitle: string
  promises: Step[] // what we commit to
  faqTitle: string
  faqs: Faq[]
}

// A policy page: numbered sections of paragraphs
export type Policy = {
  slug: string // /policies/<slug>
  title: string
  summary: string // meta description
  updated: string // yyyy-mm-dd
  sections: { heading: string; paragraphs: string[] }[]
}

// topics: ?topic=<key> opens the form with this text in the message (from the join page)
export type ContactPage = Heading & { topics: Record<Topic, string> }
export type Topic = 'volunteer' | 'partner'

// Short reports from the field, newest first
export type NewsPost = {
  id: number // its page is built from it
  title: string
  date: string // yyyy-mm-dd
  excerpt: string // on the card, also the page's meta description
  image: Photo
  body: string[] // paragraphs
}
export type NewsPage = Heading

// A field video from YouTube
export type Video = { id: string; title: string; poster: string }
export type VideosPage = Heading & { videos: Video[]; cta: Cta }

// Ways to take part. `topic` opens the contact form with that text; without it the way leads to the campaigns
export type JoinWay = { id: 'volunteer' | 'share' | 'partner'; title: string; text: string; action: string; topic?: Topic }

export type JoinPage = Heading & {
  ways: JoinWay[]
  stepsTitle: string
  steps: Step[] // what happens after a message is sent
}
