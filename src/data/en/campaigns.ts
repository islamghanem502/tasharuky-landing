import type { Campaign, CampaignDetails, CampaignsPage } from '@/types/content'

// Trial data: campaigns, sums and texts of the earlier project, to try the pages. The end dates are made up.
// Same ids, figures and photos as ar/campaigns.ts.
export const campaigns: Campaign[] = [
  {
    id: 8911,
    title: 'Clean water for displaced families in shelters and tents',
    category: 'relief',
    status: 'open',
    photo: {
      src: '/images/campaigns/water.webp',
      alt: 'A man fills water containers among waiting families',
    },
    raised: 1930,
    target: 10000,
    donors: 17,
    ends: '2027-01-31',
  },
  {
    id: 8658,
    title: 'Basket of goodness for families in need in Gaza',
    category: 'food',
    status: 'open',
    photo: {
      src: '/images/campaigns/food.webp',
      alt: 'Oil, tins and milk being packed into food baskets',
    },
    raised: 9650.12,
    target: 15000,
    donors: 84,
    ends: '2027-02-14',
  },
  {
    id: 8935,
    title: 'Winter clothing for 1,000 children of Gaza',
    category: 'seasonal',
    status: 'open',
    photo: {
      src: '/images/campaigns/clothing.webp',
      alt: 'A child’s red winter coat',
    },
    raised: 0,
    target: 50000,
    donors: 0,
    ends: '2027-03-25',
  },
  {
    id: 8926,
    title: 'Winter aid, second round',
    category: 'relief',
    status: 'open',
    photo: {
      src: '/images/campaigns/winter.webp',
      alt: 'Blankets and bedding in front of a tent',
    },
    raised: 35015.45,
    target: 60000,
    donors: 234,
    ends: '2027-03-10',
  },
  {
    id: 8665,
    title: 'School bags and stationery for displaced children in Gaza',
    category: 'family',
    status: 'ended',
    photo: {
      src: '/images/campaigns/school.webp',
      alt: 'Schoolgirls’ hands writing in their notebooks',
    },
    raised: 5419.94,
    target: 10000,
    donors: 55,
  },
]

export const campaignsPage: CampaignsPage = {
  lead: 'Open now',
  title: 'All our campaigns,',
  accent: 'in one place',
  text: 'Pick a field or search by name, and follow what each campaign has raised and what is left to reach its goal.',
}

// What each campaign's page shows. Gifts are sums from the campaign's unit price.
export const campaignDetails: Record<number, CampaignDetails> = {
  '8658': {
    summary: 'Complete food baskets for needy families in the Gaza Strip.',
    story: [
      'Amid the hard humanitarian and economic conditions families face in the Strip, the Good Basket campaign provides complete food baskets that help secure the basic needs of needy and underprivileged families and ease the burdens they carry.',
      'We aim to provide 300 food baskets at $50 each, so your gifts reach the families in greatest need directly.',
      'The Good Basket: a gift that fills homes.',
    ],
    gifts: [
      {
        amount: 50,
        text: 'A complete food basket for a family',
      },
      {
        amount: 100,
        text: 'Two food baskets for two families',
      },
      {
        amount: 250,
        text: 'Five food baskets for five families',
      },
    ],
  },
  '8665': {
    summary: 'Complete school bags with their supplies help displaced children keep learning.',
    story: [
      'The school bag and stationery project provides complete school bags, with their supplies, to displaced children in shelters in Gaza. It meets their study needs and eases the cost for their families in hard humanitarian and economic conditions.',
      'A bag helps a child carry on learning and brings hope for a better future. Every bag carries knowledge and hope.',
    ],
    video: 'A_EByf9qhUw',
  },
  '8911': {
    summary: 'Clean drinking water delivered by truck to displaced families in shelters and tents.',
    story: [
      'Amid displacement and water scarcity, thousands of displaced families in tents struggle to find clean, safe drinking water.',
      'The Water Relief campaign aims to quench the thirst of families in shelters and ease the burden of searching for water, delivering 5,000 liters per truckload, at a cost of $200, to the families most in need.',
      'Water relief: a drop of kindness brings life.',
    ],
    gifts: [
      {
        amount: 50,
        text: 'A quarter truckload: about 1,250 liters of clean water',
      },
      {
        amount: 100,
        text: 'Half a truckload: about 2,500 liters',
      },
      {
        amount: 200,
        text: 'A full truckload: 5,000 liters for families in need',
      },
    ],
  },
  '8926': {
    summary: 'Tents, tarpaulins, bedding and winter blankets to protect displaced families from cold and rain.',
    story: [
      'As the winter cold intensifies and successive storms strike, thousands of displaced families in shelters face growing hardship, lacking even the most basic means of warmth and protection.',
      'Driven by our humanitarian responsibility, the second phase of the Winter Aid Project continues our efforts to provide tents, tarpaulins, bedding and winter blankets, helping protect families from the bitter cold and heavy rain.',
      'Through your continued generosity, we bring them warmth that eases their suffering and safety that preserves their dignity.',
    ],
  },
  '8935': {
    summary: 'Winter clothing to keep the children in the tents warm and bring joy to their families.',
    story: [
      'Among the displacement tents, small bodies shiver with nothing to shield them from the winter, and mothers hold on to one simple wish: that their children be warm.',
      'With your gift, we clothe the children of the tents in warmth, put the joy of new clothes on their faces, and lift a worry from their families that displacement has made heavier.',
      'With just $50, you clothe a child and warm a mother’s heart.',
    ],
    gifts: [
      {
        amount: 50,
        text: 'Winter clothing for a child',
      },
      {
        amount: 100,
        text: 'Winter clothing for two children',
      },
      {
        amount: 500,
        text: 'Winter clothing for ten children',
      },
    ],
  },
}
