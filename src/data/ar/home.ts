import type { HomeContent } from '@/types/content'

export const home: HomeContent = {
  hero: {
    lead: 'عيدهم..',
    rest: 'يبدأ بعيديّة من يدك',
    text: 'نوصل العيدية والكسوة وفرحة العيد إلى أطفال غزة، ليعيشوا العيد كما يستحقه كل طفل.',
    primary: { label: 'قدّم عيديتك' },
    secondary: { label: 'تعرّف علينا' },
    photo: {
      src: '/images/hero/eidiya.webp',
      small: '/images/hero/eidiya-720.webp',
      width: 1416,
      height: 1821,
      alt: 'رجل مبتسم يطل من شباك أصفر مزيّن للعيد ويمدّ ظرف عيدية من تشاركي إلى طفلة سعيدة تطل من جدار مهدّم',
    },
  },
}
