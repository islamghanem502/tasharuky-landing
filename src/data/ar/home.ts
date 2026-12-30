import type { HomeContent } from '@/types/content'

export const home: HomeContent = {
  hero: {
    title: ['عيدهم يبدأ', 'من يدك'],
    text: 'عيدية وكسوة وفرحة لأطفال غزة',
    cta: { label: 'قدّم عيديتك', href: '#eidiya' },
    photo: {
      src: '/images/hero/gift.webp',
      small: '/images/hero/gift-1000.webp',
      width: 2073,
      height: 1396,
      alt: 'رجل يطل من شباك مزيّن للعيد ويمدّ يده بكارت عيدية أحمر إلى طفل مبتسم يطل من جدار مهدّم',
    },
  },
}
