import type { SectorsPage } from '@/types/content'

// Fields page, English. Same fields as ar/sectors.ts.
export const sectorsPage: SectorsPage = {
  lead: 'What we do',
  title: 'Support aimed at',
  accent: 'clear priorities',
  text: 'We group our campaigns into four clear fields, so your gift reaches where you want it.',
  sectors: [
    { id: 'food', title: 'Food security', text: 'Food baskets and meals for displaced and needy families, so no one goes to bed hungry.' },
    { id: 'relief', title: 'Urgent relief', text: 'Clean water, tents and blankets, and a quick response for families who lost their shelter and warmth.' },
    { id: 'family', title: 'Family support', text: 'We stand by orphans, women and older people, and help children keep learning.' },
    { id: 'seasonal', title: 'Seasonal programs', text: 'Ramadan meals, Eid clothes and Udhiyah, and winter clothing for children.' },
  ],
  cta: { title: 'Not sure where to start?', text: 'Browse the open campaigns, or write to us and we will point you to what suits you.' },
}
