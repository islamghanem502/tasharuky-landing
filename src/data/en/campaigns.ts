import type { Campaign, CampaignDetails, CampaignsPage } from '@/types/content'

// The live campaigns of the giving platform (ghaithalkhair.ensany.com), 18 Dec 2026: update amounts by hand.
// Same ids, amounts, images and dates as ar/campaigns.ts.
export const campaigns: Campaign[] = [
  {
    id: 8658,
    title: 'Basket of goodness for families in need in Gaza',
    category: 'food',
    status: 'open',
    icon: 'food',
    image: '/images/projects/good-basket.webp',
    raised: 9650.12,
    target: 15000,
    donors: 84,
    ends: '2026-12-25',
  },
  {
    id: 8911,
    title: 'Clean water for displaced families in shelters and tents',
    category: 'health',
    status: 'open',
    icon: 'water',
    image: '/images/projects/water-relief.webp',
    raised: 1930,
    target: 10000,
    donors: 17,
    ends: '2026-12-31',
  },
  {
    id: 8926,
    title: 'Winter aid, second round',
    category: 'health',
    status: 'open',
    icon: 'support',
    image: '/images/projects/winter-aid-2.webp',
    raised: 35015.45,
    target: 60000,
    donors: 234,
    ends: '2027-01-12',
  },
  {
    id: 8935,
    title: 'Winter clothing for 1,000 children of Gaza',
    category: 'health',
    status: 'open',
    icon: 'family',
    image: '/images/projects/winter-clothing-1000.webp',
    raised: 0,
    target: 50000,
    donors: 0,
    ends: '2027-01-15',
  },
  {
    id: 8936,
    title: 'Winter blankets for displaced families',
    category: 'health',
    status: 'open',
    icon: 'support',
    image: '/images/projects/winter-blankets.webp',
    raised: 0,
    target: 10000,
    donors: 0,
    ends: '2027-01-15',
  },
  {
    id: 8665,
    title: 'School bags and stationery for displaced children in Gaza',
    category: 'education',
    status: 'ended',
    icon: 'education',
    image: '/images/projects/school-bags.webp',
    raised: 5419.94,
    target: 10000,
    donors: 55,
  },
]

export const campaignsPage: CampaignsPage = {
  lead: 'Open now',
  title: 'All our campaigns,',
  accent: 'in one place',
  text: 'Campaigns open now in north Gaza. Pick a field or search by name, and follow what each one has raised and what is left to reach its goal.',
}

// What each campaign's page shows, after the giving platform's text. Gifts are our own sums from its unit prices.
export const campaignDetails: Record<number, CampaignDetails> = {
  8658: {
    summary: 'Complete food baskets for needy families in the Gaza Strip.',
    story: [
      'Amid the hard humanitarian and economic conditions families face in the Strip, the Good Basket campaign provides complete food baskets that help secure the basic needs of needy and underprivileged families and ease the burdens they carry.',
      'We aim to provide 300 food baskets at $50 each, so your gifts reach the families in greatest need directly.',
      'The Good Basket: a gift that fills homes.',
    ],
    gifts: [
      { amount: 50, text: 'A complete food basket for a family' },
      { amount: 100, text: 'Two food baskets for two families' },
      { amount: 250, text: 'Five food baskets for five families' },
    ],
  },
  8911: {
    summary: 'Clean drinking water delivered by truck to displaced families in shelters and tents.',
    story: [
      'Amid displacement and water scarcity, thousands of displaced families in tents struggle to find clean, safe drinking water.',
      'The Water Relief campaign aims to quench the thirst of families in shelters and ease the burden of searching for water, delivering 5,000 liters per truckload, at a cost of $200, to the families most in need.',
      'Water relief: a drop of kindness brings life.',
    ],
    gifts: [
      { amount: 50, text: 'A quarter truckload: about 1,250 liters of clean water' },
      { amount: 100, text: 'Half a truckload: about 2,500 liters' },
      { amount: 200, text: 'A full truckload: 5,000 liters for families in need' },
    ],
  },
  8926: {
    summary: 'Tents, tarpaulins, bedding and winter blankets to protect displaced families from cold and rain.',
    story: [
      'As the winter cold intensifies and successive storms strike, thousands of displaced families in shelters face growing hardship, lacking even the most basic means of warmth and protection.',
      'Driven by our humanitarian responsibility, the second phase of the Winter Aid Project continues our efforts to provide tents, tarpaulins, bedding and winter blankets, helping protect families from the bitter cold and heavy rain.',
      'Through your continued generosity, we bring them warmth that eases their suffering and safety that preserves their dignity.',
    ],
  },
  8935: {
    summary: 'Winter clothing to keep the children in the tents warm and bring joy to their families.',
    story: [
      'Among the displacement tents, small bodies shiver with nothing to shield them from the winter, and mothers hold on to one simple wish: that their children be warm.',
      'With your gift, we clothe the children of the tents in warmth, put the joy of new clothes on their faces, and lift a worry from their families that displacement has made heavier.',
      'With just $50, you clothe a child and warm a mother heart.',
    ],
    gifts: [
      { amount: 50, text: 'Winter clothing for a child' },
      { amount: 100, text: 'Winter clothing for two children' },
      { amount: 500, text: 'Winter clothing for ten children' },
    ],
  },
  8936: {
    summary: 'Warm winter blankets for displaced families in shelters.',
    story: [
      'In displacement tents that cannot keep out the winter cold, thousands of families spend freezing nights without the most basic warmth, and children and the elderly face the cold with covers that are not enough.',
      'This campaign aims to provide warm winter blankets for displaced families in shelters, to protect them from the cold and ease their suffering, at a total cost of $10,000.',
      'Contribute with us, and wrap them in the warmth of your generosity on the cold nights of displacement.',
    ],
  },
  8665: {
    summary: 'Complete school bags with their supplies help displaced children keep learning.',
    story: [
      'The school bag and stationery project provides complete school bags, with their supplies, to displaced children in shelters in Gaza. It meets their study needs and eases the cost for their families in hard humanitarian and economic conditions.',
      'A bag helps a child carry on learning and brings hope for a better future. Every bag carries knowledge and hope.',
    ],
    video: 'A_EByf9qhUw',
  },
}
