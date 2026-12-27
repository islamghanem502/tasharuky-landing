import type { HomeContent } from '@/types/content'

// Home page content, English. Same sections, order and links as ar/home.ts.
export const home: HomeContent = {
  hero: {
    text: 'We go beyond handing out aid and answering the need of the moment, to real and lasting change in people’s lives.',
    primary: { label: 'Leave your mark', href: '#campaigns' },
    secondary: { label: 'Who we are', href: '#about' },
    // generated pictures, one per value of the guide: replace with the organization's own photos when they have them
    photos: [
      {
        id: 'dignity',
        src: '/images/hero/dignity.webp',

        alt: 'A grandfather and his granddaughter smile, heads together',
      },
      {
        id: 'mercy',
        src: '/images/hero/mercy.webp',

        alt: 'An old hand holds the hand of a little girl who looks up and smiles',
      },
      { id: 'growth', src: '/images/hero/growth.webp', alt: 'A mother and her son plant an olive tree' },
    ],
  },
  // the list is in campaigns.ts
  campaigns: {
    lead: 'Our campaigns',
    title: 'Every campaign is a print',
    accent: 'you complete',
    text: 'Each gift brings another ridge closer, until the print is whole and its impact reaches people.',
  },
  // The words are ours, close to the guide and to the site we take to be theirs: to confirm with the organization.
  about: {
    lead: 'Who we are',
    title: 'People at the centre,',
    accent: 'impact as the measure',
    text: 'We are a non-profit organization that brings aid to families in need, orphans and displaced people, through professional, organized work that protects their dignity.',
    // their vision and mission, shortened. TODO: confirm the wording with the organization
    points: [
      {
        id: 'vision',
        title: 'Our vision',
        text: 'A complete humanitarian response that protects dignity, strengthens resilience and helps build a fairer, safer society.',
      },
      { id: 'mission', title: 'Our mission', text: 'Humanitarian work that starts from real need and makes sure aid reaches the people it is meant for.' },
    ],
    // generated picture, not a photo of their work
    photo: {
      src: '/images/about/print-land.webp',
      alt: 'The logo’s print as a crimson land with people on it: a father holds his daughter in a blanket beside a basket of bread, a man fills a water can while a boy drinks, a volunteer kneels by a mother and her baby at a tent, a father with a backpack leads his daughter to a lit house where a mother waits, a grandfather and his grandson plant an olive tree',
    },
    cta: { label: 'Leave your mark', href: '#campaigns' },
  },
  // TODO: confirm the four fields with the organization.
  fields: {
    lead: 'What we do',
    title: 'Where there is need,',
    accent: 'there is impact',
    text: 'We stand with families in four fields, from today’s meal to a warm winter.',
    cta: { label: 'Leave your mark', href: '#campaigns' },
    list: [
      {
        id: 'food',
        title: 'Food security',
        text: 'Food baskets, meat and ready meals',
      },
      {
        id: 'relief',
        title: 'Urgent relief',
        text: 'Essentials and quick support in a crisis',
      },
      {
        id: 'family',
        title: 'Family support',
        text: 'For women, children and older people',
      },
      {
        id: 'seasonal',
        title: 'Seasonal programs',
        text: 'Ramadan, Eid, Adahi and winter warmth',
      },
    ],
  },
  // To confirm with the organization: each line is a commitment
  promise: {
    lead: 'Our promise to you',
    title: 'Before you leave your mark,',
    accent: 'here is our word',
    text: 'Three commitments we keep from day one, in every campaign and with every contribution.',
    list: [
      { id: 'need', title: 'We start from need', text: 'We go first to those who need it most, not to those who are easiest to reach.' },
      { id: 'dignity', title: 'We deliver with dignity', text: 'Help reaches the people it is meant for, in a way that keeps their dignity.' },
      { id: 'impact', title: 'We measure impact', text: 'We follow what has changed in people’s lives, and tell you about it.' },
    ],
    // generated pictures, not photos of their work: replace with the organization's own
    photos: [
      {
        src: '/images/promise/food.webp',
        alt: 'A volunteer in an Athar vest hands a father a box of food, while his daughter laughs with a loaf in her hands',
      },
      { src: '/images/promise/coat.webp', alt: 'Two hands button a new yellow coat on a smiling boy, his grandmother behind him looking on' },
    ],
  },
  // our words, to confirm with the organization
  call: {
    title: ['Your dot', 'completes it'],
    text: '“أثر” means impact. Choose a campaign, and leave yours in someone’s life.',
    cta: { label: 'Give now', href: '#campaigns' },
  },
}
