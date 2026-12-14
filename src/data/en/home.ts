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
    ],
    done: {
      lead: 'Real success stories',
      title: 'Campaigns your kindness completed',
      items: [
        {
          id: 8912,
          title: 'Winter clothes for 1,000 children in the camps',
          category: 'health',
          icon: 'support',
          image: '/images/field/child-gift-800.webp',
          raised: 50088.36,
          target: 50000,
        },
        {
          id: 8898,
          title: '1,000 food parcels for Gaza',
          category: 'food',
          icon: 'food',
          image: '/images/field/parcels-shelf.webp',
          raised: 40012.98,
          target: 40000,
        },
        {
          id: 8894,
          title: 'Winter aid (2) for displaced families in shelters',
          category: 'health',
          icon: 'support',
          image: '/images/field/team-overlook-800.webp',
          raised: 10000.49,
          target: 10000,
        },
        {
          id: 8887,
          title: 'Winter aid for displaced families in Gaza',
          category: 'health',
          icon: 'support',
          image: '/images/field/aid-ruins-800.webp',
          raised: 30002.68,
          target: 30000,
        },
        {
          id: 8657,
          title: 'Water for displaced families in Gaza',
          category: 'food',
          icon: 'water',
          image: '/images/field/water-truck-800.webp',
          raised: 10149.97,
          target: 10000,
        },
        {
          id: 8656,
          title: 'Shelter tents for displaced families in Gaza',
          category: 'health',
          icon: 'support',
          image: '/images/field/team-rubble-800.webp',
          raised: 20019.37,
          target: 20000,
        },
      ],
    },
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

  field: {
    tag: 'Team rounds · Beit Lahia',
    title: 'From the field:',
    accent: 'how your gift arrives',
    text: 'Real photos from our team’s rounds, from assessing needs to the family’s door.',
    stops: [
      {
        src: '/images/field/team-rubble.webp',
        alt: 'A Gayth Alkhayre volunteer checks on a destroyed neighborhood',
        title: 'We assess needs',
        text: 'We visit each neighborhood and record what every family needs.',
      },
      {
        src: '/images/field/parcels-shelf.webp',
        alt: 'Two volunteers stack food parcels on shelves',
        title: 'We pack the baskets',
        text: 'We buy from local markets and pack every basket.',
      },
      {
        src: '/images/field/water-truck.webp',
        alt: 'Our team fills water from a tanker among destroyed homes',
        title: 'We fill the water',
        text: 'Clean water goes from the tanker into each family’s jugs.',
      },
      {
        src: '/images/field/aid-ruins.webp',
        alt: 'Two volunteers carry aid through the rubble',
        title: 'We deliver',
        text: 'We carry it through the rubble to the door and record every handover.',
      },
    ],
    follow: { label: 'Follow our daily rounds', on: ['facebook', 'instagram', 'telegram'] },
  },

  partners: {
    title: 'Our partners in giving',
    items: [
      { name: 'National Ribat for the Support of the Palestinian People', logo: '/images/partners/ribat.webp', place: 'Mauritania' },
      { name: 'Kaaf Humanitarian', logo: '/images/partners/kaf.webp', place: 'Al Islah Society · Bahrain', href: 'https://kaaf.bh' },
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
