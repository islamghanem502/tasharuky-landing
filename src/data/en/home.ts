import type { HomeContent } from '@/types/content'

export const home: HomeContent = {
  meta: {
    title: 'Their Eid starts with you | Tasharuky',
    text: 'The Eid al-Fitr campaign of Tasharuky: Eid gifts, new clothes and joy for the children of Gaza.',
  },
  hero: {
    lead: 'Their Eid..',
    rest: ['begins with', 'a\u00a0gift', 'from you'],
    text: 'We bring Eid gifts, new clothes and joy to the children of Gaza, so they live Eid the way every child deserves.',
    primary: { href: '/#gifts', label: 'Give an Eid gift' },
    secondary: { href: '/#how', label: 'How it arrives' },
    photo: {
      src: '/images/hero/red-envelope.webp',
      width: 1560,
      height: 976,
      small: true,
      alt: 'A smiling man leans out of a yellow window dressed for Eid and hands a red Tasharuky gift envelope to a happy girl looking out of a broken wall',
    },
  },
  // TODO: sample data, replace with the real gifts, prices and sums. Keep ids, figures and photos the same in both languages.
  gifts: {
    title: 'An Eid for every child',
    text: 'Choose one gift or more, and bring Eid to a child in Gaza.',
    currency: '$',
    raised: 32800,
    target: 57000,
    list: [
      {
        id: 'clothes',
        title: 'Eid clothes',
        text: 'New clothes for a child to wear on Eid morning.',
        icon: 'clothes',
        price: 25,
        photo: { src: '/images/gifts/clothes.webp', width: 840, height: 560, alt: 'A smiling boy in a new coat, held by his grandmother' },
        raised: 9600,
        target: 15000,
      },
      {
        id: 'eidiya',
        title: 'An Eid gift',
        text: 'A small envelope in the hand, a big joy in the heart.',
        icon: 'eidiya',
        price: 10,
        photo: { src: '/images/gifts/eidiya.webp', width: 840, height: 560, alt: 'A girl looks up and smiles as an older hand holds hers' },
        raised: 8600,
        target: 10000,
      },
      {
        id: 'needs',
        title: 'Eid basket',
        text: 'Food that lasts a whole family through Eid.',
        icon: 'basket',
        price: 40,
        photo: { src: '/images/gifts/needs.webp', width: 840, height: 560, alt: 'A father and his daughter smile over a box of food' },
        raised: 8400,
        target: 20000,
      },
      {
        id: 'cakes',
        title: 'Eid cakes',
        text: 'Cakes and sweets for a family on Eid morning.',
        icon: 'cakes',
        price: 15,
        photo: { src: '/images/gifts/cakes.webp', width: 840, height: 560, alt: 'A smiling grandfather with his granddaughter leaning on his shoulder' },
        raised: 6200,
        target: 12000,
      },
    ],
    other: { title: 'Any amount', text: 'Every amount brings Eid closer to a child.' },
    extras: {
      title: 'Add to the joy',
      text: 'Small extras that complete your gift. Pick the ones you like.',
      list: [
        { id: 'toy', title: 'An Eid toy', icon: 'toy', price: 8 },
        { id: 'sweets', title: 'Eid sweets', icon: 'sweets', price: 3 },
        { id: 'shoes', title: 'New shoes', icon: 'shoes', price: 12 },
        { id: 'balloons', title: 'Balloons', icon: 'balloons', price: 5 },
      ],
    },
  },
  // Facts and figures from tasharuky.org and tasharuky.com
  about: {
    title: 'Tasharuky, behind every gift that arrives',
    text: 'Tasharuky is a digital platform for humanitarian work, part of a nonprofit registered in the United States. We launch each campaign, follow it from the moment you give, and document its arrival.',
    photo: {
      src: '/images/about/team.webp',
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
    more: { label: 'More about us', href: '/about' },
  },
  how: {
    title: 'How does your gift arrive?',
    steps: [
      { title: 'You choose', text: 'Pick what you want to give, and get your receipt by email.' },
      { title: 'We prepare it', text: 'Our field team gets the clothes and gifts ready before Eid morning.' },
      { title: 'It arrives', text: 'We hand it to the child, and publish a report of what was achieved.' },
    ],
  },
  // Answers from the policies of tasharuky.org
  questions: {
    title: 'Before you give',
    list: [
      { question: 'Who delivers my gift?', answer: 'Our own field team. We do not run our campaigns through partners or middlemen.' },
      { question: 'How will I know it arrived?', answer: 'You get a receipt by email right away, and after Eid we publish a report of what was done.' },
      {
        question: 'Is the payment safe?',
        answer: 'Yes. Payments go through licensed payment providers, and we never store your card details.',
        more: { label: 'Privacy policy', href: '/privacy' },
      },
      {
        question: 'I entered the wrong amount. What now?',
        answer: 'Write to us within 14 days and before the money is spent. We answer within 3 working days.',
        more: { label: 'Refund policy', href: '/refund-policy' },
      },
    ],
    contact: { text: 'Another question? Write to us and we will answer.', more: { label: 'Contact us', href: '/contact' } },
  },
  lastCall: {
    title: 'They draw Eid.\nYou bring it.',
    text: 'New clothes, a gift, Eid cakes. Small wishes on a wall, and you can make them real.',
    give: { label: 'Give an Eid gift', href: '/#gifts' },
    eid: '2027-03-09', // expected, to be confirmed when the moon is seen
    photo: {
      src: '/images/last-call/child-wall.webp',
      width: 1500,
      height: 1150,
      small: true,
      alt: 'A girl in worn clothes draws Eid in chalk on a broken wall, while her little brother holds on to her and smiles at the drawing',
    },
  },
}
