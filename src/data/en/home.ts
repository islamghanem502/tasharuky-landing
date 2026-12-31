import type { HomeContent } from '@/types/content'

export const home: HomeContent = {
  hero: {
    lead: 'Their Eid..',
    rest: 'begins with a gift from you',
    text: 'We bring Eid gifts, new clothes and joy to the children of Gaza, so they live Eid the way every child deserves.',
    primary: { href: '#campaigns', label: 'Give an Eid gift' },
    secondary: { href: '#how', label: 'How it arrives' },
    photo: {
      src: '/images/hero/eidiya.webp',
      small: '/images/hero/eidiya-720.webp',
      width: 1055,
      height: 1367,
      alt: 'A smiling man leans out of a yellow window dressed for Eid and hands a green Tasharuky gift envelope to a happy girl looking out of a broken wall',
    },
  },
  // TODO: sample data, replace with the real campaigns. Keep ids, figures and photos the same in both languages.
  campaigns: {
    title: 'An Eid for every child',
    text: 'Choose a campaign and bring Eid to a child in Gaza.',
    currency: '$',
    list: [
      {
        id: 'clothes',
        title: 'Eid clothes',
        text: 'New clothes for a child to wear on Eid morning.',
        photo: { src: '/images/campaigns/clothes.webp', alt: 'A smiling boy in a new coat, held by his grandmother' },
        raised: 9600,
        target: 15000,
        give: { label: 'Give clothes' },
      },
      {
        id: 'eidiya',
        title: 'An Eid gift',
        text: 'A small envelope in the hand, a big joy in the heart.',
        photo: { src: '/images/campaigns/eidiya.webp', alt: 'A girl looks up and smiles as an older hand holds hers' },
        raised: 8600,
        target: 10000,
        give: { label: 'Give a gift' },
      },
      {
        id: 'needs',
        title: 'Eid essentials',
        text: 'A basket of food that lasts a family through Eid.',
        photo: { src: '/images/campaigns/needs.webp', alt: 'A father and his daughter smile over a box of food' },
        raised: 8400,
        target: 20000,
        give: { label: 'Give a basket' },
      },
      {
        id: 'cakes',
        title: 'Eid cakes',
        text: 'Cakes and sweets that bring the family together on Eid morning.',
        photo: { src: '/images/campaigns/cakes.webp', alt: 'A smiling grandfather with his granddaughter leaning on his shoulder' },
        raised: 6200,
        target: 12000,
        give: { label: 'Give cakes' },
      },
    ],
  },
  // Facts and figures from tasharuky.org and tasharuky.com
  about: {
    title: 'Tasharuky, behind every gift that arrives',
    text: 'Tasharuky is a digital platform for humanitarian work, part of a nonprofit registered in the United States. We launch each campaign, follow it from the moment you give, and document its arrival.',
    photo: {
      src: '/images/about/team.webp',
      small: '/images/about/team-720.webp',
      width: 1240,
      height: 930,
      alt: 'A member of the field team hands a box to a mother and her smiling daughter',
    },
    seal: { code: '501(c)(3)', label: 'Registered' },
    figures: [
      { value: 52498, label: 'supporters' },
      { value: 102, label: 'active campaigns' },
      { value: 18, label: 'countries' },
    ],
  },
  how: {
    title: 'How does your gift arrive?',
    text: 'Three steps, from your hand to the hand of a child in Gaza.',
    steps: [
      { title: 'You choose', text: 'Pick a campaign and an amount, and get your receipt by email.' },
      { title: 'We prepare it', text: 'Our field team gets the clothes and gifts ready before Eid morning.' },
      { title: 'It arrives', text: 'We hand it to the child, and publish a report of what was achieved.' },
    ],
  },
  lastCall: {
    title: 'They draw Eid.\nYou bring it.',
    text: 'New clothes, a gift, Eid cakes. Small wishes on a wall, and you can make them real.',
    give: { label: 'Give an Eid gift', href: '#campaigns' },
    eid: '2027-03-09', // expected, to be confirmed when the moon is seen
    photo: {
      src: '/images/last-call/wall.webp',
      small: '/images/last-call/wall-800.webp',
      width: 1440,
      height: 1150,
      alt: 'A girl in worn clothes draws Eid in chalk on a broken wall, while her little brother holds on to her and smiles at the drawing',
    },
  },
}
