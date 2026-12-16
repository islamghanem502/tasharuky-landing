import type { Campaign, CampaignsPage } from '@/types/content'

// Snapshot of the live campaigns, 14 Dec 2026: update amounts and dates by hand.
// Shared by the home row and the campaigns page.
export const campaigns: Campaign[] = [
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
    summary: 'Food baskets with the basics, delivered to families in need across the Gaza Strip.', // TODO: confirm with the team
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
]

export const campaignsPage: CampaignsPage = {
  lead: 'Open now',
  title: 'All our campaigns,',
  accent: 'in one place',
  text: 'Campaigns open now in north Gaza. Pick a field or search by name, and follow what each one has raised and what is left to reach its goal.',
}
