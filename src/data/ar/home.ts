import type { HomeContent } from '@/types/content'

export const home: HomeContent = {
  hero: {
    lead: 'عيدهم..',
    rest: 'يبدأ بعيديّة من يدك',
    text: 'نوصل العيدية والكسوة وفرحة العيد إلى أطفال غزة، ليعيشوا العيد كما يستحقه كل طفل.',
    primary: { href: '#eidiya', label: 'قدّم عيديتك' },
    secondary: { label: 'تعرّف علينا' },
    photo: {
      src: '/images/hero/eidiya.webp',
      small: '/images/hero/eidiya-720.webp',
      width: 1416,
      height: 1821,
      alt: 'رجل مبتسم يطل من شباك أصفر مزيّن للعيد ويمدّ ظرف عيدية من تشاركي إلى طفلة سعيدة تطل من جدار مهدّم',
    },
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
