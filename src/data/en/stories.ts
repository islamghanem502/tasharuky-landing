import type { Campaign, CampaignDetails, StoriesPage } from '@/types/content'

// Trial data: completed campaigns of the earlier project. Same ids, figures and photos as ar/stories.ts. `impact` is what the sum covered.
export const stories: Campaign[] = [
  {
    id: 8912,
    title: 'Winter clothing for 1,000 children in the tents',
    category: 'seasonal',
    status: 'completed',
    photo: {
      src: '/images/stories/clothing.webp',
      alt: 'Two boys smile as they try on new coats',
    },
    raised: 50088.36,
    target: 50000,
    donors: 378,
    impact: 'Winter clothing for 1,000 children',
  },
  {
    id: 8898,
    title: '1,000 food parcels for the people of Gaza',
    category: 'food',
    status: 'completed',
    photo: {
      src: '/images/stories/food.webp',
      alt: 'Food parcels in bags, ready to hand out',
    },
    raised: 40012.98,
    target: 40000,
    donors: 303,
    impact: '1,000 food parcels for families in need',
  },
  {
    id: 8656,
    title: 'Shelter tents for displaced families in Gaza',
    category: 'relief',
    status: 'completed',
    photo: {
      src: '/images/stories/tents.webp',
      alt: 'Two young men take a tarpaulin in front of a tent',
    },
    raised: 20019.37,
    target: 20000,
    donors: 75,
    impact: 'Enough to equip 27 shelter tents',
  },
  {
    id: 8657,
    title: 'Clean water for displaced families in Gaza',
    category: 'relief',
    status: 'completed',
    photo: {
      src: '/images/stories/water.webp',
      alt: 'A man at work on a water truck',
    },
    raised: 10149.97,
    target: 10000,
    donors: 44,
    impact: 'Enough for 50 water trucks, about 250,000 liters',
  },
]

export const storiesPage: StoriesPage = {
  lead: 'Success stories',
  title: 'Because of your giving,',
  accent: 'wishes became reality',
  text: 'Campaigns that reached their goal, thanks to God and to supporters like you, bringing warmth, food, water and shelter to displaced families in Gaza.',
  cta: {
    title: 'Be part of the next success story',
    text: 'Every story here began with a single contribution. Support an open campaign today and be part of the next impact.',
  },
}

// What each story's page shows
export const storyDetails: Record<number, CampaignDetails> = {
  '8656': {
    summary: 'Shelter tents that protect displaced families from cold and rain, and give them privacy and safety.',
    story: [
      'In the harsh conditions the people of Gaza live through, thousands of families lost their homes and were forced to flee and live without the most basic necessities.',
      'The campaign set out to provide shelter tents for displaced families, to protect them from the cold and rain and give them safer, more private shelter. One tent costs 735 dollars, and your contribution gives a family a shelter that keeps its dignity and eases its suffering.',
    ],
    video: 'Trz3aWoeyJg',
  },
  '8657': {
    summary: 'Clean, safe drinking water reached displaced families in shelters by truck.',
    story: [
      'Thousands of displaced people in Gaza struggle to find clean, safe drinking water, with water sources damaged and resources scarce.',
      'The "Water supply" campaign set out to provide drinking water to displaced families in shelters, to meet their daily needs and ease the suffering of thirst and displacement. One truck holds 5,000 liters and costs 200 dollars. Water supply: life goes on.',
    ],
    video: '6_y8-0Nto3Q',
  },
  '8898': {
    summary: 'A thousand food parcels reached families in need across Gaza.',
    story: [
      'In the hard humanitarian and economic conditions families in Gaza live through, the 1,000 food parcels project met their basic needs and eased their living burden.',
      'With your giving we delivered complete food parcels to the families most in need, to give them some peace of mind and help them face the harshness of their conditions. With your giving, we fill homes with goodness.',
    ],
    video: 'tWwSzrvlZ8Q',
  },
  '8912': {
    summary: 'Warm winter clothing for a thousand children living in shelter tents.',
    story: [
      'Among the tents of displacement in the shelters, we brought the warmth of giving to 1,000 children with winter clothes that protect their small bodies from the cold.',
      'Thanks to your contributions we gave the children warmth and joy, and eased the burden of clothing them for their families. The clothing for one child costs 50 dollars.',
    ],
    video: 'ZRdTjQ4PQc0',
  },
}
