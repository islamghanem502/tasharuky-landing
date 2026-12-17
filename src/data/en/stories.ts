import type { Campaign, CampaignDetails, StoriesPage } from '@/types/content'

// Completed campaigns of the giving platform, 18 Dec 2026. Same ids, amounts and images as ar/stories.ts.
export const stories: Campaign[] = [
  {
    id: 8912,
    title: 'Winter clothing for 1,000 children in the tents',
    category: 'health',
    status: 'completed',
    icon: 'family',
    image: '/images/stories/winter-clothing-children.webp',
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
    icon: 'parcel',
    image: '/images/stories/food-parcels-1000.webp',
    raised: 40012.98,
    target: 40000,
    donors: 303,
    impact: '1,000 food parcels for families in need',
  },
  {
    id: 8887,
    title: 'Winter aid for displaced families in Gaza',
    category: 'health',
    status: 'completed',
    icon: 'support',
    image: '/images/stories/winter-aid-relief.webp',
    raised: 30002.68,
    target: 30000,
    donors: 218,
  },
  {
    id: 8656,
    title: 'Shelter tents for displaced families in Gaza',
    category: 'health',
    status: 'completed',
    icon: 'place',
    image: '/images/stories/shelter-tents.webp',
    raised: 20019.37,
    target: 20000,
    donors: 75,
    impact: 'Enough to equip 27 shelter tents',
  },
  {
    id: 8657,
    title: 'Clean water for displaced families in Gaza',
    category: 'food',
    status: 'completed',
    icon: 'water',
    image: '/images/stories/water-trucks.webp',
    raised: 10149.97,
    target: 10000,
    donors: 44,
    impact: 'Enough for 50 water trucks, about 250,000 litres',
  },
  {
    id: 8894,
    title: 'Winter aid (2) for displaced families in shelters',
    category: 'health',
    status: 'completed',
    icon: 'support',
    image: '/images/stories/winter-aid-relief-2.webp',
    raised: 10000.49,
    target: 10000,
    donors: 44,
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

export const storyDetails: Record<number, CampaignDetails> = {
  8912: {
    summary: 'Warm winter clothing for a thousand children living in shelter tents.',
    story: [
      'Among the tents of displacement in the shelters, we brought the warmth of giving to 1,000 children with winter clothes that protect their small bodies from the cold.',
      'Thanks to your contributions we gave the children warmth and joy, and eased the burden of clothing them for their families. The clothing for one child costs 50 dollars.',
    ],
    video: 'ZRdTjQ4PQc0',
  },
  8898: {
    summary: 'A thousand food parcels reached families in need across Gaza.',
    story: [
      'In the hard humanitarian and economic conditions families in Gaza live through, the 1,000 food parcels project met their basic needs and eased their living burden.',
      'With your giving we delivered complete food parcels to the families most in need, to give them some peace of mind and help them face the harshness of their conditions. With your giving, we fill homes with goodness.',
    ],
    video: 'tWwSzrvlZ8Q',
  },
  8887: {
    summary: 'Tents, tarpaulins, bedding and winter blankets for displaced families in Gaza.',
    story: [
      'In the harsh conditions the people of Gaza live through, thousands of displaced families faced the winter cold and rain without proper shelter or supplies.',
      'The "Winter aid" campaign set out to provide tents, tarpaulins, bedding and winter blankets to protect families and ease their suffering. Your contributions gave them warmth and safety, and helped them face the winter with dignity.',
    ],
    video: 'VEzRaYKzgdQ',
  },
  8656: {
    summary: 'Shelter tents that protect displaced families from cold and rain, and give them privacy and safety.',
    story: [
      'In the harsh conditions the people of Gaza live through, thousands of families lost their homes and were forced to flee and live without the most basic necessities.',
      'The campaign set out to provide shelter tents for displaced families, to protect them from the cold and rain and give them safer, more private shelter. One tent costs 735 dollars, and your contribution gives a family a shelter that keeps its dignity and eases its suffering.',
    ],
    video: 'Trz3aWoeyJg',
  },
  8657: {
    summary: 'Clean, safe drinking water reached displaced families in shelters by truck.',
    story: [
      'Thousands of displaced people in Gaza struggle to find clean, safe drinking water, with water sources damaged and resources scarce.',
      'The "Water supply" campaign set out to provide drinking water to displaced families in shelters, to meet their daily needs and ease the suffering of thirst and displacement. One truck holds 5,000 litres and costs 200 dollars. Water supply: life goes on.',
    ],
    video: '6_y8-0Nto3Q',
  },
  8894: {
    summary: 'Tents, tarpaulins, bedding and winter blankets for displaced families in shelters, second round.',
    story: [
      'In the harsh conditions displaced families in shelters live through, thousands of families faced the winter cold and rain without proper shelter or supplies.',
      'The "Winter aid 2" campaign set out to provide tents, tarpaulins, bedding and winter blankets to protect families and ease their suffering. Your contributions gave them warmth and safety, and helped them face the winter with dignity.',
    ],
  },
}
