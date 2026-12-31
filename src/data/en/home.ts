import type { HomeContent } from '@/types/content'

export const home: HomeContent = {
  hero: {
    lead: 'Their Eid..',
    rest: 'begins with a gift from you',
    text: 'We bring Eid gifts, new clothes and joy to the children of Gaza, so they live Eid the way every child deserves.',
    primary: { href: '#eidiya', label: 'Give an Eid gift' },
    secondary: { href: '#campaigns', label: 'See the campaigns' },
    photo: {
      src: '/images/hero/eidiya.webp',
      small: '/images/hero/eidiya-720.webp',
      width: 1416,
      height: 1821,
      alt: 'A smiling man leans out of a yellow window dressed for Eid and hands a red Tasharuky gift envelope to a happy girl looking out of a broken wall',
    },
  },
  // TODO: sample data, replace with the real campaigns. Keep ids, figures and photos the same in both languages.
  campaigns: {
    title: 'Open a window of Eid',
    text: 'Choose a campaign, and be the hand that brings the joy.',
    currency: '$',
    list: [
      {
        id: 'clothes',
        title: 'Eid clothes',
        text: 'New clothes for a child to wear on Eid morning.',
        photo: { src: '/images/campaigns/clothes.webp', alt: 'A woman helps a smiling boy into a new coat' },
        raised: 6400,
        target: 15000,
        give: { label: 'Give Eid clothes' },
      },
      {
        id: 'eidiya',
        title: 'An Eid gift for every child',
        text: 'A small envelope in the hand, a big joy in the heart.',
        photo: { src: '/images/campaigns/eidiya.webp', alt: 'A girl looks up and smiles as an older hand holds hers' },
        raised: 4150,
        target: 10000,
        give: { label: 'Give an Eid gift', href: '#eidiya' },
      },
      {
        id: 'needs',
        title: 'Eid essentials',
        text: 'Food and sweets that last a family through Eid.',
        photo: { src: '/images/campaigns/needs.webp', alt: 'A father and his daughter smile over a box of food' },
        raised: 9800,
        target: 20000,
        give: { label: 'Give an Eid basket' },
      },
    ],
  },
  // TODO: amounts and what they bring come from the team
  eidiya: {
    title: "Every envelope, a child's joy",
    text: 'Choose your Eid envelope and we deliver it to a child in Gaza.',
    currency: '$',
    gifts: [
      { amount: 25, label: 'Gift for a child' },
      { amount: 50, label: 'Gift and clothes' },
      { amount: 100, label: 'Eid for a family' },
    ],
    custom: { label: 'Your own amount', placeholder: 'Amount', field: 'Amount in US dollars' },
    cta: 'Give your Eid gift',
  },
}
