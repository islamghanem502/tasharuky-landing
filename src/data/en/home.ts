import type { HomeContent } from '@/types/content'

// Home page content, English. Same sections, order and links as ar/home.ts.
export const home: HomeContent = {
  hero: {
    text: 'We go beyond handing out aid and answering the need of the moment, to real and lasting change in people’s lives.',
    primary: { label: 'Leave your mark', href: '#campaigns' },
    secondary: { label: 'Our values', href: '#values' },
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
  // Trial campaigns: see ar/home.ts
  campaigns: {
    lead: 'Our campaigns',
    title: 'Every campaign is a print',
    accent: 'you complete',
    text: 'Each gift brings another ridge closer, until the print is whole and its impact reaches people.',
    list: [
      {
        id: 'water',
        category: 'Clean water',
        title: 'Clean water for displaced families in shelters and tents',
        text: 'Clean drinking water delivered by truck to displaced families in shelters and tents.',
        photo: { src: '/images/campaigns/water.webp', alt: 'A man fills water containers among waiting families' },
        raised: 1930,
        target: 10000,
        donors: 17,
      },
      {
        id: 'food',
        category: 'Food baskets',
        title: 'Basket of goodness for families in need in Gaza',
        text: 'Complete food baskets for needy families in the Gaza Strip.',
        photo: { src: '/images/campaigns/food.webp', alt: 'Oil, tins and milk being packed into food baskets' },
        raised: 9650.12,
        target: 15000,
        donors: 84,
      },
      {
        id: 'clothing',
        category: 'Winter clothing',
        title: 'Winter clothing for 1,000 children of Gaza',
        text: 'Winter clothing to keep the children in the tents warm and bring joy to their families.',
        photo: { src: '/images/campaigns/clothing.webp', alt: 'A child’s red winter coat' },
        raised: 0,
        target: 50000,
        donors: 0,
      },
      {
        id: 'winter',
        category: 'Winter aid',
        title: 'Winter aid, second round',
        text: 'Tents, tarpaulins, bedding and winter blankets to protect displaced families from cold and rain.',
        photo: { src: '/images/campaigns/winter.webp', alt: 'Blankets and bedding in front of a tent' },
        raised: 35015.45,
        target: 60000,
        donors: 234,
      },
      {
        id: 'school',
        category: 'Education',
        title: 'School bags and stationery for displaced children in Gaza',
        text: 'Complete school bags with their supplies help displaced children keep learning.',
        photo: { src: '/images/campaigns/school.webp', alt: 'Schoolgirls’ hands writing in their notebooks' },
        raised: 5419.94,
        target: 10000,
        donors: 55,
      },
    ],
    note: 'The campaigns, sums and photos here are samples, only to show the design.',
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
      src: '/images/about/print-journey.webp',
      alt: 'The logo’s print as a land people live on: a volunteer hugs a girl, a father and son play with running water, the girl shares a loaf with her grandfather and mother, then leaps with her school bag, and at the top a young volunteer gives her hand to a boy beside a lit house',
    },
    cta: { label: 'Donate now', href: '#campaigns' },
  },
  // TODO: confirm the four fields with the organization. The pictures are for trying the design
  fields: {
    lead: 'What we do',
    title: 'Where there is need,',
    accent: 'there is impact',
    text: 'We stand with families in four fields, from today’s meal to a warm winter.',
    cta: { label: 'Donate now', href: '#campaigns' },
    list: [
      {
        id: 'food',
        title: 'Food security',
        text: 'Food baskets, meat and ready meals',
        photo: { src: '/images/fields/food.webp', alt: 'An elderly woman holds the hand of a volunteer who brings her bread and vegetables, her eyes wet' },
      },
      {
        id: 'relief',
        title: 'Urgent relief',
        text: 'Essentials and quick support in a crisis',
        photo: { src: '/images/fields/relief.webp', alt: 'A volunteer carries a girl wrapped in a blanket, her head on his shoulder' },
      },
      {
        id: 'family',
        title: 'Family support',
        text: 'For women, children and older people',
        photo: { src: '/images/fields/family.webp', alt: 'A grandfather and granddaughter lean their heads together, smiling' },
      },
      {
        id: 'seasonal',
        title: 'Seasonal programs',
        text: 'Ramadan, Eid, Adahi and winter warmth',
        photo: { src: '/images/fields/seasonal.webp', alt: 'A child’s red winter coat' },
      },
    ],
  },
  values: {
    lead: 'Our values',
    title: 'Seven ridges',
    accent: 'in one fingerprint',
    text: 'No two people share a fingerprint. That is why we chose it as our symbol of human dignity, and each ridge carries a value we work by.',
    list: [
      { id: 'dignity', title: 'Dignity', text: 'We help in a way that protects a person’s dignity before anything else.' },
      { id: 'mercy', title: 'Mercy', text: 'We see the person before we see the need.' },
      { id: 'solidarity', title: 'Solidarity', text: 'We carry for one another, and the load gets lighter for everyone.' },
      { id: 'professionalism', title: 'Professionalism', text: 'We turn good intentions into organized work with clear steps.' },
      { id: 'integration', title: 'Integration', text: 'We bring efforts together. What we complete jointly is bigger than what we do alone.' },
      { id: 'measurement', title: 'Measurement', text: 'Impact is how we judge success, so we measure it rather than just describe it.' },
      { id: 'sustainability', title: 'Sustainability', text: 'We look for the change that stays after the work is done.' },
    ],
  },
  journey: {
    lead: 'The journey',
    title: 'From kindness',
    accent: 'to humankind',
    text: 'Impact starts small and grows with every step.',
    steps: [
      { id: 'kindness', title: 'Kindness', text: 'A value we believe in and an honest intention to start from.' },
      { id: 'action', title: 'Action', text: 'Professional, organized work that answers a real need.' },
      { id: 'proof', title: 'Result', text: 'A tangible change we can see and measure.' },
      { id: 'human', title: 'People', text: 'Lasting change that they live every day.' },
    ],
  },
}
