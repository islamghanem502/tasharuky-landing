import type { HomeContent } from '@/types/content'

// Home page content, English. Same sections, order and links as ar/home.ts.
export const home: HomeContent = {
  hero: {
    text: 'We go beyond handing out aid and answering the need of the moment, to real and lasting change in people’s lives.',
    primary: { label: 'See our values', href: '#values' },
    secondary: { label: 'Our name', href: '#name' },
    // trial photos, from another charity's site: replace before launch
    photos: [
      { src: '/images/trial/child.webp', alt: 'A volunteer sits with a boy and hands him a gift' },
      { src: '/images/trial/walk.webp', alt: 'Three volunteers carry meals between the tents' },
      { src: '/images/trial/water.webp', alt: 'Volunteers fill water from a tanker' },
    ],
    press: { hint: 'Press and hold to leave your print', done: 'This is how impact starts: one touch, then it spreads' },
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
