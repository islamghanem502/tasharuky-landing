import type { NewsPage, NewsPost } from '@/types/content'

// News page intro, English
export const newsPage: NewsPage = {
  lead: 'News',
  title: 'Latest',
  accent: 'from the field',
  text: 'News from Gayth Alkhayre in Gaza: what we see on the ground, and what we bring to displaced and affected families.',
}

// News, newest first. Same posts as ar/news.ts; the photos carry their Arabic text.
export const news: NewsPost[] = [
  {
    id: 355,
    title: 'Gaza drowns in the winter cold, and the crisis deepens with every storm',
    date: '2026-12-17',
    excerpt: 'With every weather front, the suffering in Gaza returns, and winter has not yet reached its peak.',
    image: { src: '/images/news/355.webp', alt: 'A displaced family’s tent surrounded by rainwater in Gaza' },
    body: [
      'With every weather front, the suffering in Gaza returns, and winter has not yet reached its peak.',
      'Worn-out tents, exhausted by displacement, cannot stand up to the heavy rain and strong winds.',
      'Muddy ground turns into swamps that flood what little bedding and belongings families have left.',
      'Streets are underwater because the infrastructure has collapsed and the rainwater drains are destroyed.',
      'Health facilities are besieged by water, which multiplies the health and environmental risks.',
      'Between the cold and the flooding, thousands of children and elderly people spend their nights without safe shelter or enough warmth.',
      'As the storms follow one another, the tragedy deepens and displaced families can bear less and less.',
      'Temporary fixes can no longer meet the scale of the growing humanitarian disaster.',
      'Bringing in caravans, pumps and engineering equipment, and providing safe shelter, is an urgent humanitarian need.',
      'Gaza is a disaster zone, and every delay in relief means more suffering and more lives at risk.',
    ],
  },
  {
    id: 353,
    title: 'Gayth Alkhayre delivers urgent winter aid to families hit by rainwater',
    date: '2026-11-15',
    excerpt: 'The association toured displaced families whose tents were flooded by rain and handed them emergency winter aid.',
    image: { src: '/images/news/353.webp', alt: 'Two volunteers of the association carrying winter blankets between tents' },
    body: [
      'Gayth Alkhayre toured the displaced families whose tents were flooded by rainwater in the Gaza Strip, to see their conditions and urgent needs in the hard humanitarian circumstances they live in.',
      'During the visit the association handed emergency winter aid to the affected families, to ease their suffering and give them warmth and protection from the cold and rain.',
      'This response is part of the association’s work to relieve displaced families and stand by them, as the need for winter supplies and safe shelter grows.',
    ],
  },
  {
    id: 352,
    title: 'The specter of starvation hangs over Gaza',
    date: '2026-10-22',
    excerpt: 'The suffering in Gaza is not only destruction, displacement and lost shelter; it reaches the daily struggle for food.',
    image: { src: '/images/news/352.webp', alt: 'A news card about a new wave of famine threatening Gaza' },
    body: [
      'The suffering in Gaza is not only destruction, displacement and lost shelter. It reaches the daily bread that has become a struggle to survive. With food, vegetables and fruit banned or restricted from entering, fears of a return of famine grow, and so does the hardship of thousands of families worn down by hunger and poverty.',
    ],
  },
  {
    id: 351,
    title: 'The winter of displacement: when warmth becomes a wish',
    date: '2026-10-21',
    excerpt:
      'When winter comes, families look for the warmth and safety of home, but the displaced in Gaza meet it with a worry that returns with every cloud.',
    image: { src: '/images/news/351.webp', alt: 'White tents sunk in mud under a rainy sky' },
    body: [
      'When winter comes, families look for the warmth and safety of home, but the displaced in Gaza meet it with a worry that returns with every cloud and cold breeze. In fragile tents the rain is an extra burden, the wind creeps over children’s bodies, and parents try to protect them with whatever blankets they have, which are not enough to keep out the cold.',
      'The hardship of displacement doubles when mattresses and clothes get wet, the ground around the tents turns to mud, and finding a dry place to sleep becomes a hard wish. Children, the elderly and the sick need protection and care most, with shelter lost and the simplest needs hard to meet.',
      'Helping these families is an urgent human need. A tent that shields from the rain, a tarp that stops the wind, a blanket that gives warmth and winter clothes for a child can ease long nights and keep some calm and dignity for families.',
      'We at Gayth Alkhayre – Gaza look to generous people for their support, so that together we can reach out to our displaced families and give them what helps them face the winter. Every contribution, however small, can carry warmth to a child, rest to a mother and hope to a family worn down by displacement.',
      'Give what you can, so our people find a warmth that protects them and hearts that stand by them.',
    ],
  },
]
