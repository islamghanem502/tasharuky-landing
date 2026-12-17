import type { SectorsPage } from '@/types/content'

// Sectors page, English. Same sectors and links as ar/sectors.ts.
export const sectorsPage: SectorsPage = {
  lead: 'Our sectors',
  title: 'Support aimed at',
  accent: 'clear priorities',
  text: 'We work in relief, health, empowerment and education, and group our campaigns into clear sectors so your gift reaches where you want it.',
  sectors: [
    {
      id: 'food',
      icon: 'food',
      field: 'food',
      title: 'Food security',
      text: 'Food baskets and meals for displaced and needy families, so no one goes to bed hungry.',
    },
    {
      id: 'emergency',
      icon: 'water',
      field: 'health',
      title: 'Emergency and relief',
      text: 'Clean water, tents and winter covers, and a quick response for families who lost their shelter and warmth.',
    },
    {
      id: 'health',
      icon: 'health',
      field: 'health',
      title: 'Healthcare',
      text: 'We care for people with disabilities and help them take an active part in society.',
    },
    { id: 'support', icon: 'support', title: 'Orphans and families', text: 'We support orphans and families in need, and secure them a dignified life.' },
    { id: 'empower', icon: 'empower', title: 'Women and children', text: 'We empower women and children, and open doors of hope and self-reliance.' },
    {
      id: 'education',
      icon: 'education',
      title: 'Education and culture',
      text: 'We promote education and cultural awareness, to unlock the energy of new generations.',
    },
  ],
  cta: { title: 'Not sure where to start?', text: 'Browse the open campaigns, or write to us and we will point you to what suits you.' },
}
