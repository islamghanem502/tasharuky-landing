import type { HomeContent } from '@/types/content'

export const home: HomeContent = {
  hero: {
    lead: 'عيدهم..',
    rest: 'يبدأ بعيديّة من يدك',
    text: 'نوصل العيدية والكسوة وفرحة العيد إلى أطفال غزة، ليعيشوا العيد كما يستحقه كل طفل.',
    primary: { label: 'قدّم عيديتك' },
    secondary: { label: 'تعرّف علينا' },
    photo: {
      src: '/images/hero/gift.webp',
      small: '/images/hero/gift-1000.webp',
      width: 2202,
      height: 1542,
      alt: 'رجل يطل من شباك مزيّن للعيد ويمدّ يده بكارت عيدية أحمر إلى طفل مبتسم يطل من جدار مهدّم',
    },
  },
}
