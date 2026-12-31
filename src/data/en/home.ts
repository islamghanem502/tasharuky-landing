import type { HomeContent } from '@/types/content'

export const home: HomeContent = {
  meta: {
    title: 'Their Eid starts with you | Tasharuky',
    text: 'The Eid al-Fitr campaign of Tasharuky: Eid gifts, new clothes and joy for the children of Gaza.',
  },
  hero: {
    lead: 'Their Eid..',
    rest: 'begins with a gift from you',
    text: 'We bring Eid gifts, new clothes and joy to the children of Gaza, so they live Eid the way every child deserves.',
    primary: { href: '/#campaigns', label: 'Give an Eid gift' },
    secondary: { href: '/#how', label: 'How it arrives' },
    photo: {
      src: '/images/hero/eidiya.webp',
      width: 1055,
      height: 1367,
      widths: [480, 720, 1055],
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
        photo: {
          src: '/images/campaigns/clothes.webp',
          width: 840,
          height: 560,
          widths: [420, 640, 840],
          alt: 'A smiling boy in a new coat, held by his grandmother',
        },
        raised: 9600,
        target: 15000,
        give: 'Give new clothes',
        story: [
          'In many homes in Gaza, Eid arrives with the same clothes as months ago. This campaign brings each child a full outfit in the right size: clothes, shoes and a coat.',
          'Our field team buys the clothes and hands them out in the days before Eid, so every child picks what they like and wears it on Eid morning.',
        ],
        gifts: [
          { amount: 25, text: 'New clothes for one child' },
          { amount: 50, text: 'New clothes for two children' },
          { amount: 100, text: 'New clothes for four children' },
        ],
      },
      {
        id: 'eidiya',
        title: 'An Eid gift',
        text: 'A small envelope in the hand, a big joy in the heart.',
        photo: {
          src: '/images/campaigns/eidiya.webp',
          width: 840,
          height: 560,
          widths: [420, 640, 840],
          alt: 'A girl looks up and smiles as an older hand holds hers',
        },
        raised: 8600,
        target: 10000,
        give: 'Give an Eid gift',
        story: [
          'The Eid gift is the first thing a child waits for on Eid morning. We put it in a neat envelope and place it in their hand, to buy whatever makes them happy.',
          'The gifts reach children in shelters and damaged neighbourhoods during the days of Eid.',
        ],
        gifts: [
          { amount: 10, text: 'An Eid gift for one child' },
          { amount: 30, text: 'Eid gifts for three children' },
          { amount: 50, text: 'Eid gifts for five children' },
        ],
      },
      {
        id: 'needs',
        title: 'Eid essentials',
        text: 'A basket of food that lasts a family through Eid.',
        photo: {
          src: '/images/campaigns/needs.webp',
          width: 840,
          height: 560,
          widths: [420, 640, 840],
          alt: 'A father and his daughter smile over a box of food',
        },
        raised: 8400,
        target: 20000,
        give: 'Give a basket',
        story: [
          'The Eid basket holds what a family needs for the holiday: flour, rice, oil, sugar and dates, enough for a table that brings everyone together.',
          "We prepare the baskets locally and bring them to the family's door, starting with families who lost their provider.",
        ],
        gifts: [
          { amount: 40, text: 'A basket for a small family' },
          { amount: 80, text: 'A basket for a large family' },
          { amount: 160, text: 'Baskets for two large families' },
        ],
      },
      {
        id: 'cakes',
        title: 'Eid cakes',
        text: 'Cakes and sweets that bring the family together on Eid morning.',
        photo: {
          src: '/images/campaigns/cakes.webp',
          width: 840,
          height: 560,
          widths: [420, 640, 840],
          alt: 'A smiling grandfather with his granddaughter leaning on his shoulder',
        },
        raised: 6200,
        target: 12000,
        give: 'Give Eid cakes',
        story: [
          'The smell of baking is how every home knows Eid has come. We give families their Eid cakes and sweets, so they gather around them as they always did.',
          'The cakes are baked locally: joy for the family, and income for the baker.',
        ],
        gifts: [
          { amount: 15, text: 'Eid cakes for one family' },
          { amount: 30, text: 'Eid cakes for two families' },
          { amount: 75, text: 'Eid cakes for five families' },
        ],
      },
    ],
  },
  // Facts and figures from tasharuky.org and tasharuky.com
  about: {
    title: 'Tasharuky, behind every gift that arrives',
    text: 'Tasharuky is a digital platform for humanitarian work, part of a nonprofit registered in the United States. We launch each campaign, follow it from the moment you give, and document its arrival.',
    photo: {
      src: '/images/about/team.webp',
      width: 1240,
      height: 930,
      widths: [480, 720, 1240],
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
    text: 'Three steps, from your hand to the hand of a child in Gaza.',
    steps: [
      { title: 'You choose', text: 'Pick a campaign and an amount, and get your receipt by email.' },
      { title: 'We prepare it', text: 'Our field team gets the clothes and gifts ready before Eid morning.' },
      { title: 'It arrives', text: 'We hand it to the child, and publish a report of what was achieved.' },
    ],
  },
  // Answers from the policies of tasharuky.org
  questions: {
    title: 'Before you give',
    text: 'What people ask us when they give for the first time.',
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
  },
  lastCall: {
    title: 'They draw Eid.\nYou bring it.',
    text: 'New clothes, a gift, Eid cakes. Small wishes on a wall, and you can make them real.',
    give: { label: 'Give an Eid gift', href: '/#campaigns' },
    eid: '2027-03-09', // expected, to be confirmed when the moon is seen
    photo: {
      src: '/images/last-call/wall.webp',
      width: 1500,
      height: 1150,
      widths: [480, 800, 1200, 1500],
      alt: 'A girl in worn clothes draws Eid in chalk on a broken wall, while her little brother holds on to her and smiles at the drawing',
    },
  },
}
