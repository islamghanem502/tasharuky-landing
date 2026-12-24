import type { HomeContent } from '@/types/content'

// Home page content, English. Same sections, order and links as ar/home.ts.
export const home: HomeContent = {
  hero: {
    text: 'We go beyond handing out aid and answering the need of the moment, to real and lasting change in people’s lives.',
    primary: { label: 'See our values', href: '#values' },
    secondary: { label: 'Our name', href: '#name' },
    // generated pictures, one per value of the guide: replace with the organization's own photos when they have them
    photos: [
      {
        id: 'dignity',
        src: '/images/hero/dignity.webp',
        cut: '/images/hero/dignity-cut.webp',
        alt: 'A grandfather and his granddaughter smile, heads together',
      },
      {
        id: 'mercy',
        src: '/images/hero/mercy.webp',
        cut: '/images/hero/mercy-cut.webp',
        alt: 'An old hand holds the hand of a little girl who looks up and smiles',
      },
      { id: 'growth', src: '/images/hero/growth.webp', cut: '/images/hero/growth-cut.webp', alt: 'A mother and her son plant an olive tree' },
    ],
  },
  name: {
    lead: 'Our name',
    title: 'Three words,',
    accent: 'one promise',
    text: 'We did not choose our name only to introduce ourselves. Each word in it is a commitment we answer for.',
    words: [
      { id: 'impact', tone: 'gold', word: 'Impact', text: 'The tangible results and positive change that humanitarian work sets out to achieve.' },
      { id: 'humanity', tone: 'blue', word: 'Humanitarian', text: 'The values and ethics we stand on, with dignity, mercy and solidarity first.' },
      {
        id: 'organization',
        tone: 'crimson',
        word: 'Organization',
        text: 'The institution that turns values into professional, organized work that can be measured and sustained.',
      },
    ],
    promise: 'People at the centre of the work, and impact as the measure of its success.',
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
