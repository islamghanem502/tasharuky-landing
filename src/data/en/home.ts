import type { HomeContent } from '@/types/content'

export const home: HomeContent = {
  hero: {
    lead: 'Their Eid..',
    rest: 'begins with a gift from you',
    text: 'We bring Eid gifts, new clothes and joy to the children of Gaza, so they live Eid the way every child deserves.',
    primary: { href: '#eidiya', label: 'Give an Eid gift' },
    secondary: { label: 'About us' },
    photo: {
      src: '/images/hero/eidiya.webp',
      small: '/images/hero/eidiya-720.webp',
      width: 1416,
      height: 1821,
      alt: 'A smiling man leans out of a yellow window dressed for Eid and hands a Tasharuky gift envelope to a happy girl looking out of a broken wall',
    },
  },
  // TODO: amounts and what they bring come from the team
  eidiya: {
    title: "Every envelope, a child's joy",
    text: 'Choose your Eid envelope and we deliver it to a child in Gaza.',
    currency: '$',
    gifts: [
      { amount: 25, label: 'An Eid gift for a child' },
      { amount: 50, label: 'A gift and new clothes' },
      { amount: 100, label: 'A full Eid for a family' },
    ],
    custom: { label: 'Any amount you like', placeholder: 'Amount', field: 'Amount in US dollars' },
    cta: 'Give your Eid gift',
  },
}
