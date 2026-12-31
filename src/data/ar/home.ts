import type { HomeContent } from '@/types/content'

export const home: HomeContent = {
  hero: {
    lead: 'عيدهم..',
    rest: 'يبدأ بعيديّة من يدك',
    text: 'نوصل العيدية والكسوة وفرحة العيد إلى أطفال غزة، ليعيشوا العيد كما يستحقه كل طفل.',
    primary: { href: '#eidiya', label: 'قدّم عيديتك' },
    secondary: { href: '#campaigns', label: 'تفاصيل الحملة' },
    photo: {
      src: '/images/hero/eidiya.webp',
      small: '/images/hero/eidiya-720.webp',
      width: 1416,
      height: 1821,
      alt: 'رجل مبتسم يطل من شباك أصفر مزيّن للعيد ويمدّ ظرف عيدية أحمر من تشاركي إلى طفلة سعيدة تطل من جدار مهدّم',
    },
  },
  // TODO: sample data, replace with the real campaigns. Keep ids, figures and photos the same in both languages.
  campaigns: {
    title: 'افتح لهم شباك العيد',
    text: 'اختر حملتك، وكن اليد التي تصل منها الفرحة.',
    currency: '$',
    list: [
      {
        id: 'clothes',
        title: 'كسوة العيد',
        text: 'ملابس جديدة يستقبل بها الطفل صباح العيد.',
        photo: { src: '/images/campaigns/clothes.webp', alt: 'سيدة تساعد طفلًا مبتسمًا على ارتداء معطف جديد' },
        raised: 6400,
        target: 15000,
        give: { label: 'قدّم كسوة' },
      },
      {
        id: 'eidiya',
        title: 'عيدية لكل طفل',
        text: 'ظرف صغير في يده، وفرحة كبيرة في قلبه.',
        photo: { src: '/images/campaigns/eidiya.webp', alt: 'طفلة تنظر إلى أعلى مبتسمة ويد كبير تمسك يدها' },
        raised: 4150,
        target: 10000,
        give: { label: 'قدّم عيدية', href: '#eidiya' },
      },
      {
        id: 'needs',
        title: 'احتياجات العيد',
        text: 'سلة طعام وحلوى تكفي الأسرة أيام العيد.',
        photo: { src: '/images/campaigns/needs.webp', alt: 'أب وابنته يبتسمان أمام صندوق طعام' },
        raised: 9800,
        target: 20000,
        give: { label: 'قدّم سلة العيد' },
      },
    ],
  },
  // TODO: amounts and what they bring come from the team
  eidiya: {
    title: 'كل ظرف.. فرحة طفل',
    text: 'اختر ظرف عيديتك، ونحن نوصله إلى طفل في غزة.',
    currency: '$',
    gifts: [
      { amount: 25, label: 'عيدية لطفل' },
      { amount: 50, label: 'عيدية وكسوة لطفل' },
      { amount: 100, label: 'عيد كامل لأسرة' },
    ],
    custom: { label: 'مبلغ من اختيارك', placeholder: 'اكتب المبلغ', field: 'المبلغ بالدولار' },
    cta: 'قدّم عيديتك',
  },
}
