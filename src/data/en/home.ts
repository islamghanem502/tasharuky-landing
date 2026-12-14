import type { HomeContent } from '@/types/content'

// Home page content, English. Numbers, images and links match ar/home.ts.
export const home: HomeContent = {
  hero: {
    tag: 'A drop from you, rain for them',
    lead: 'Your kindness,',
    accent: 'reaches North Gaza',
    text: 'Clean water, food baskets and cash aid reach families in Beit Lahia, and we show you where your gift went.',
    slides: [
      {
        src: '/images/field/child-gift.webp',
        alt: 'A Gayth Alkhayre volunteer sits with a child and hands him a gift',
        caption: 'A moment with a child from one of our families',
        focus: '62% 55%',
      },
      {
        src: '/images/field/water-truck.webp',
        alt: 'Our team fills water from a tanker among destroyed homes',
        caption: 'Water from the tanker to families',
        focus: '45% 45%',
      },
      {
        src: '/images/field/team-walk.webp',
        alt: 'Three Gayth Alkhayre team members carry meals between tents',
        caption: 'Meals carried to the tents',
        focus: '50% 50%',
      },
      {
        src: '/images/field/team-overlook.webp',
        alt: 'Two Gayth Alkhayre team members look over a destroyed street in Beit Lahia',
        caption: 'On our rounds in Beit Lahia',
        focus: '55% 50%',
      },
    ],
    backdrop: '/images/field/aid-ruins-backdrop.webp',
    donateLabel: 'Contribute now',
    secondary: { label: 'Browse campaigns', href: '#campaigns' },
  },

  // real totals: the site's counters and the giving platform
  impact: {
    title: 'Thank you for all we’ve achieved together',
    note: 'Behind every number, a family',
    stats: [
      { value: 101507, label: 'Beneficiaries of our services', icon: 'people', plus: true },
      { value: 78, label: 'Charity projects', icon: 'parcel' },
      { value: 222942, label: 'Given by you so far', icon: 'cash', money: true },
    ],
  },

  dua: {
    label: 'Our prayer with every contribution',
    text: 'رَبَّنَا تَقَبَّلْ مِنَّا إِنَّكَ أَنتَ السَّمِيعُ الْعَلِيمُ',
    meaning: 'Our Lord, accept this from us. You are the All-Hearing, the All-Knowing.',
    source: 'Al-Baqarah 2:127',
  },

  about: {
    title: 'About',
    accent: 'Gayth Alkhayre',
    text: 'A charity from Beit Lahia providing relief and development across the Gaza Strip, with a focus on those most in need: emergency relief, health, psychosocial support and education. Our aim is a capable, empowered Palestinian community.',
    area: 'Beit Lahia, North Gaza',
    since: 2023,
    serves: {
      title: 'Who we serve:',
      text: 'individuals and families across North Gaza facing economic hardship, displacement or other circumstances that call for support. We work to ease their burden and improve their quality of life.',
    },
    fields: [
      { icon: 'support', label: 'Relief' },
      { icon: 'health', label: 'Health' },
      { icon: 'empower', label: 'Psychosocial support' },
      { icon: 'education', label: 'Education' },
    ],
    figures: [
      { value: 122, label: 'volunteers with us' },
      { value: 1530, label: 'contributors who trust us' },
    ],
    image: { src: '/images/about/olive-rubble.webp', alt: 'An olive tree growing from a destroyed house, as a volunteer carries a water jug toward it' },
  },

  // snapshot of the giving platform, 14 Dec 2026: update amounts and dates by hand
  campaigns: {
    lead: 'Campaigns that need you now',
    title: 'Choose where your',
    accent: 'kindness goes',
    text: 'Campaigns open now in Gaza. Contribute to the one you choose; payment is secure on the Ensany platform, with an instant receipt.',
    open: [
      {
        id: 8658,
        title: 'Basket of goodness for families in need in Gaza',
        category: 'food',
        icon: 'food',
        image: '/images/projects/food.webp',
        raised: 9263.12,
        target: 15000,
        donors: 78,
        ends: '2026-12-24',
        virtue: { text: 'Or feeding on a day of severe hunger', source: 'Al-Balad 90:14' },
      },
      {
        id: 8911,
        title: 'Clean water for displaced families in shelters and tents',
        category: 'health',
        icon: 'water',
        image: '/images/field/water-fill.webp',
        raised: 1730,
        target: 10000,
        donors: 14,
        ends: '2026-12-31',
      },
      {
        id: 8926,
        title: 'Winter aid, second round',
        category: 'health',
        icon: 'support',
        image: '/images/field/team-walk-800.webp',
        raised: 14306.05,
        target: 60000,
        donors: 103,
        ends: '2027-01-11',
      },
      // samples: replace with live campaigns
      {
        id: 1,
        sample: true,
        title: 'Charity bread for displaced families in North Gaza',
        category: 'food',
        icon: 'food',
        image: '/images/field/parcels-shelf.webp',
        raised: 4200,
        target: 12000,
        donors: 41,
        ends: '2027-01-20',
      },
      {
        id: 2,
        sample: true,
        title: 'Winter blankets for children in the tents',
        category: 'health',
        icon: 'support',
        image: '/images/field/child-gift-800.webp',
        raised: 7800,
        target: 20000,
        donors: 66,
        ends: '2027-01-05',
      },
      {
        id: 3,
        sample: true,
        title: 'Shelter tents for displaced families',
        category: 'health',
        icon: 'family',
        image: '/images/field/team-overlook-800.webp',
        raised: 11250,
        target: 35000,
        donors: 89,
        ends: '2027-01-31',
      },
    ],
  },

  vision: {
    text: 'To be a leading charity in Palestine, working to the highest standards of quality and making a real difference in the lives of people in need.',
    goalsTitle: 'Our goals',
    goals: [
      { id: 'support', icon: 'support', title: 'Support', text: 'We stand with orphans and families in need and help them live with dignity.' },
      { id: 'health', icon: 'health', title: 'Healthcare', text: 'We care for people with disabilities and help them take an active part in society.' },
      { id: 'empower', icon: 'empower', title: 'Empowerment', text: 'We empower women and children, opening the way to hope and self-reliance.' },
      {
        id: 'education',
        icon: 'education',
        title: 'Education',
        text: 'We promote learning and cultural awareness to unlock the potential of a new generation.',
      },
    ],
  },

  partners: {
    lead: 'In partnership with',
    title: 'Our partners',
    accent: 'in giving',
    items: [
      { name: 'National Ribat for the Support of the Palestinian People', logo: '/images/partners/ribat.webp', place: 'Mauritania' },
      { name: 'Kaaf Humanitarian', logo: '/images/partners/kaf.webp', place: 'Al Islah Society · Bahrain', href: 'https://kaaf.bh' },
      // from the live site's partner strip; TODO: their logos
      { name: 'Palestinian Ministry of Health', icon: 'health', place: 'Gaza' },
      { name: 'Beit Lahia Municipality', icon: 'place', place: 'North Gaza' },
      { name: 'Ministry of Education and Higher Education', icon: 'education', place: 'Gaza' },
    ],
    invite: { text: 'Represent an organization and want to give with us?', link: { label: 'Get in touch', href: '#contact' } },
  },

  nextGoal: {
    lead: 'Help us reach our next goal',
    title: 'Ramadan baskets',
    accent: 'for 500 families',
    text: 'Before Ramadan, we are preparing a food basket for each of the families most in need in Beit Lahia. Give what you can: a drop from you is rain for them.',
    image: { src: '/images/goal/child-gift.webp', alt: 'A Gayth Alkhayre volunteer sits with a child and hands him a gift' },
    funding: { raised: 6400, target: 20000 },
    perFamily: 40, // one basket
    familiesLabel: 'Families covered',
    donateLabel: 'Contribute to this goal',
    donateHref: '#donate', // TODO: goal payment link
    secondary: { label: 'Browse campaigns', href: '#campaigns' },
  },
}
