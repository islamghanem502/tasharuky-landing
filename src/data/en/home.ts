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
    secondary: { label: 'See our projects', href: '#projects' },
  },

  impact: {
    title: 'Thank you for all we’ve achieved together',
    note: 'North Gaza, since 2023',
    stats: [
      // mock totals
      { value: 1250, label: 'Families reached', icon: 'family' },
      { value: 18000, label: 'Gallons of clean water', icon: 'water' },
      { value: 2400, label: 'Food baskets', icon: 'food' },
      { value: 950, label: 'Vegetable baskets', icon: 'veg' },
    ],
  },

  hadith: {
    narrator: 'Narrated by Abu Hurayrah (may Allah be pleased with him)',
    text: 'The Messenger of Allah ﷺ said: “Charity does not decrease wealth. No one forgives except that Allah increases him in honor, and no one humbles himself for the sake of Allah except that Allah raises him.”',
    highlight: 'Charity does not decrease wealth.',
    source: 'Sahih Muslim, 2588',
  },

  about: {
    title: 'About',
    accent: 'Gayth Alkhayre',
    text: 'A charity from Beit Lahia providing relief and development across the Gaza Strip, with a focus on those most in need: emergency relief, health, psychosocial support and education. Our aim is a capable, empowered Palestinian community.',
    area: 'Beit Lahia, North Gaza',
    since: 2023,
    figures: [
      { value: 101507, label: 'Beneficiaries', plus: true },
      { value: 78, label: 'Charity projects' },
    ],
    serves: {
      title: 'Who we serve:',
      text: 'individuals and families across North Gaza facing economic hardship, displacement or other circumstances that call for support. We work to ease their burden and improve their quality of life.',
    },
    image: { src: '/images/about/olive-rubble.webp', alt: 'An olive tree growing from a destroyed house, as a volunteer carries a water jug toward it' },
  },

  projects: {
    title: 'Choose where',
    accent: 'your giving goes',
    text: 'Four ongoing projects in North Gaza. Contribute to the one you choose, and we’ll show you what it delivered.',
    items: [
      {
        id: 'water',
        title: 'Water Distribution',
        summary: 'We distribute gallons of clean drinking water, install water tanks and support families who cannot secure the water they need.',
        image: '/images/field/water-fill.webp',
        goals: ['Provide clean, safe water to families in need', 'Reduce health risks from contaminated water', 'Raise awareness of water-related hygiene'],
        virtue: { text: 'The best charity is giving water', source: 'Ahmad and Abu Dawud' },
        status: 'ongoing',
        icon: 'water',
        funding: { raised: 8600, target: 10000, donors: 214 }, // mock
        gift: { amount: 10, gives: 'fills 20 gallons with clean water' }, // mock
        donateHref: '#donate', // TODO: project payment link
        href: '/en/projects/water', // TODO: details page
      },
      {
        id: 'food',
        title: 'Food Baskets',
        summary: 'Complete food baskets with rice, oil, sugar, grains and canned goods, enough to sustain a family for several days.',
        image: '/images/projects/food.webp',
        goals: ['Give families in need the food to live with dignity', 'Ease the hardship families face', 'Strengthen solidarity and compassion'],
        virtue: { text: 'Or feeding on a day of severe hunger', source: 'Al-Balad 90:14' },
        status: 'ongoing',
        icon: 'food',
        funding: { raised: 8400, target: 15000, donors: 168 }, // mock
        gift: { amount: 40, gives: 'feeds a family for a week' }, // mock
        donateHref: '#donate', // TODO: project payment link
        href: '/en/projects/food', // TODO: details page
      },
      {
        id: 'vegetables',
        title: 'Vegetable Baskets',
        summary: 'Fresh, seasonal vegetables delivered to families on a regular basis, bought from local farmers.',
        image: '/images/projects/vegetables.webp',
        goals: [
          'Provide fresh, healthy vegetables to families in need',
          'Support local farmers by buying from them',
          'Improve food security and nutrition in Gaza',
        ],
        virtue: { text: 'Spend, and it will be spent on you', source: 'Sahih Muslim' },
        status: 'ongoing',
        icon: 'veg',
        funding: { raised: 2100, target: 6000, donors: 57 }, // mock
        gift: { amount: 15, gives: 'brings a family fresh vegetables' }, // mock
        donateHref: '#donate', // TODO: project payment link
        href: '/en/projects/vegetables', // TODO: details page
      },
      {
        id: 'cash',
        title: 'Cash Assistance',
        summary: 'Direct cash support for the families in greatest need, spent on their own priorities: food, medicine and rent.',
        image: '/images/projects/cash.webp',
        goals: ['Ease the financial burden on families in need', 'Let families spend the support where it matters most', 'Respond quickly to emergencies'],
        virtue: { text: 'Charity never decreases wealth', source: 'Sahih Muslim' },
        status: 'ongoing',
        icon: 'cash',
        funding: { raised: 2300, target: 12000, donors: 43 }, // mock
        gift: { amount: 50, gives: 'gives a family urgent support' }, // mock
        donateHref: '#donate', // TODO: project payment link
        href: '/en/projects/cash', // TODO: details page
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
    secondary: { label: 'Explore our projects', href: '#projects' },
  },
}
