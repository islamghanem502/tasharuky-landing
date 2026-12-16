import type { Campaign, CampaignsPage } from '@/types/content'

// Snapshot of the live campaigns, 14 Dec 2026: update amounts and dates by hand.
// Shared by the home row and the campaigns page.
export const campaigns: Campaign[] = [
  {
    id: 8658,
    title: 'مشروع سلة الخير للأسر المحتاجة في قطاع غزة',
    category: 'food',
    icon: 'food',
    image: '/images/projects/food.webp',
    raised: 9263.12,
    target: 15000,
    donors: 78,
    ends: '2026-12-24',
    summary: 'سلال غذائية بالمواد الأساسية تصل إلى الأسر المحتاجة في قطاع غزة.', // TODO: confirm with the team
  },
  {
    id: 8911,
    title: 'سقيا الخير للعائلات النازحة في مراكز الإيواء والخيام',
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
    title: 'الدفعة الثانية من مشروع معونة الشتاء',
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
    title: 'الرغيف الخيري للأسر النازحة في شمال غزة',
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
    title: 'الأغطية الشتوية لأطفال الخيام',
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
    title: 'خيام الإيواء للعائلات النازحة',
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
  lead: 'حملات مفتوحة الآن',
  title: 'كل حملاتنا،',
  accent: 'في مكان واحد',
  text: 'حملات مفتوحة في شمال قطاع غزة. اختر المجال أو ابحث باسم الحملة، وتابع ما جُمع لكل حملة وما بقي حتى تكتمل.',
}
