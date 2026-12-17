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
    supporters: { value: 1530, label: 'contributors who trust us' }, // from the site's counters
    donateLabel: 'Contribute now',
    secondary: { label: 'Browse campaigns', href: '#campaigns' },
  },

  // real totals: the site's counters and the giving platform
  impact: {
    title: 'Thank you for all we’ve achieved together',
    note: 'Behind every number, a family',
    stats: [
      {
        value: 101507,
        label: 'Beneficiaries of our services',
        text: 'Families and individuals in North Gaza reached with aid and care.',
        icon: 'people',
        plus: true,
      },
      { value: 78, label: 'Charity projects', text: 'In food, water, health, education and empowerment.', icon: 'parcel' },
      { value: 222942, label: 'Given by you so far', text: 'Through our contribution platform, for the families most in need.', icon: 'cash', money: true },
    ],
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
    image: { src: '/images/about/olive-rubble.webp', alt: 'An olive tree growing from a destroyed house, as a volunteer carries a water jug toward it' },
  },

  campaigns: {
    lead: 'Campaigns that need you now',
    title: 'Choose where your',
    accent: 'kindness goes',
    text: 'Campaigns open now in Gaza. Contribute to the one you choose; payment is secure, with an instant receipt.',
  },

  vision: {
    text: 'To be a leading charity in Palestine, working to the highest standards of quality and making a real difference in the lives of people in need.',
    photos: {
      main: { src: '/images/field/team-overlook.webp', alt: 'Two Gayth Alkhayre team members look over a destroyed street in Beit Lahia' },
      arch: { src: '/images/field/water-fill.webp', alt: 'A Gayth Alkhayre volunteer fills water from a tanker' },
    },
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
}
